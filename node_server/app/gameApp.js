import { getIo } from "../SocketServer.js";
import Game from "../model/Game.js";
import Player from "../model/Player.js";
import GameDao from "../dao/GameDao.js";

console.log("Game server started...");

const io = getIo();

setInterval(() => {
  const games = GameDao.getGames();
  games.forEach((game) => {
    game.state.players.forEach((player) => {
      if (player && !io.sockets.sockets.get(player.socketId)) {
        GameDao.delGame(game.id);
        io.emit("gameInfo", {
          message: "Game cancelled due to player disconnection.",
          type: "info",
        });
      }
    });
  });
}, 1000);

io.on("connection", (socket) => {
  socket.on("manageGame", (playerData) => {
    const player = new Player({ ...playerData, socketId: socket.id });

    if (player.cardList.length < 5) {
      socket.emit("gameInfo", {
        message: "Not enough cards.",
        type: "warning",
      });
      return;
    }

    const existingGame = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === player.id)
    );
    if (existingGame) {
      socket.emit("gameInfo", {
        message: "You are already in a game.",
        type: "info",
        gameState: existingGame.state,
      });
      return;
    }

    let game = GameDao.getAvailableGame();
    if (!game) {
      const gameId = Math.floor(Math.random() * 1000);
      game = new Game(gameId, player.id);
      GameDao.addGame(game);
    }

    if (game.addPlayer(player)) {
      socket.emit("gameInfo", {
        message: "You joined the game!",
        type: "success",
        gameState: game.state,
      });

      if (game.state.players[0] && game.state.players[1]) {
        game.state.players.forEach((p) => {
          const playerSocket = io.sockets.sockets.get(p.socketId);
          if (playerSocket) {
            playerSocket.emit("gameLaunched", game.state);
          }
        });
      }
    } else {
      socket.emit("gameInfo", {
        message: "The game is already full.",
        type: "error",
      });
    }
    socket.emit("gameInfo", game.state);
  });

  // Création de partie
  socket.on("createGame", (playerData) => {
    const player = new Player({ ...playerData, socketId: socket.id });
    if (player.cardList.length < 5) {
      socket.emit("gameInfo", {
        message: "Not enough cards",
        type: "warning",
      });
      return;
    }
    // Verification qu'une partie n'existe pas deja avec ce joueur
    const existingGame = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === player.id)
    );
    if (existingGame) {
      socket.emit("gameInfo", {
        message: "You are already in a game.",
        type: "error",
      });
      return;
    }

    const gameId = Math.floor(Math.random() * 1000);
    const game = new Game(gameId);
    game.addPlayer(player);
    GameDao.addGame(game);

    socket.emit("gameInfo", {
      message: "Game created!",
      type: "success",
      //gameState: game.state,
    });
  });

  // Rejoindre une partie
  socket.on("joinGame", (playerData) => {
    const player = new Player({ ...playerData, socketId: socket.id });
    const game = GameDao.getAvailableGame(); // Singleton utilisé ici

    if (game.addPlayer(player)) {
      socket.emit("gameJoined", {
        message: "You joined the game!",
        gameState: game.state,
      });

      if (game.state.players[0] && game.state.players[1]) {
        game.stateplayers[0].socketId.emit("gameLaunched", game.state);
        game.stateplayers[1].socketId.emit("gameLaunched", game.state);
      }
    } else {
      socket.emit("gameInfo", {
        message: "The game is already full.",
        type: "info",
      });
    }
  });

  socket.on("cancelGame", (playerId) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === playerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "error" });
      return;
    }

    GameDao.delGame(game.id);
    io.emit("gameInfo", { message: "Game cancelled.", type: "success" });
  });

  // Attaque
  socket.on("attack", ({ attackerId, attackingCardId, targetCardId }) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === attackerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "info" });
      return;
    }

    const result = game.attack(attackerId, attackingCardId, targetCardId);
    if (result) {
      io.emit("updateGameState", game.state);
      if (game.isGameOver()) {
        io.emit("gameOver", {
          winner: game.state.players.find(
            (p) => p?.cardList && p.cardList.length > 0
          )?.login,
        });
      }
    } else {
      socket.emit("gameInfo", { message: result, type: "info" });
    }
  });

  // Sélection de carte
  socket.on("selectCard", ({ playerId, card }) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === playerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "error" });
      return;
    }

    const player = game.state.players.find((p) => p?.id === playerId);
    if (player) {
      game.selectCard(player, card);
      io.emit("updateGameState", game.state);
    } else {
      socket.emit("gameInfo", { message: "Player not found.", type: "error" });
    }
  });

  // Définir le joueur qui commence
  socket.on("setStartingPlayer", ({ playerId }) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === playerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "error" });
      return;
    }

    game.setStartingPlayer(playerId);
    io.emit("updateGameState", game.state);
  });

  // Ajouter un point d'action
  socket.on("addActionPoint", ({ playerId, pointAmount }) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === playerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "error" });
      return;
    }

    game.addActionPoint(playerId, pointAmount);
    io.emit("updateGameState", game.state);
  });

  // Fin du tour
  socket.on("endTurn", (playerId) => {
    const game = GameDao.getGames().find((g) =>
      g.state.players.some((p) => p?.id === playerId)
    );

    if (!game) {
      socket.emit("gameInfo", { message: "Game not found.", type: "error" });
      return;
    }

    game.nextTurn();
    game.state.players.forEach((p) => {
      const playerSocket = io.sockets.sockets.get(p.socketId);
      if (playerSocket) {
        playerSocket.emit("updateGameState", game.state);
      }
    });
  });
});
