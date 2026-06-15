import {
  Box,
  Grid,
  Typography,
  LinearProgress,
  Button,
  Paper,
} from "@mui/material";
import Player from "../../app/model/Player";
import Game from "../../app/model/Game";
import CardModel from "../../app/model/Card";
import { useDispatch, useSelector } from "react-redux";
import CardGame from "./CardGame";
import SocketSing from "../../app/socket/SocketSing";
import { useEffect, useState } from "react";
import { setGame } from "../../app/stores/GameSlice";

interface Props {
  currentPlayer: Player;
  opponent: Player;
  gameState?: Game;
}

export default function GamezoneArena({
  currentPlayer,
  opponent,
}: //gameState,
Props) {
  const socket = SocketSing.getInstance().getSocket();
  const dispatch = useDispatch();
  const allCards = useSelector(
    (state: { card: { cards: CardModel[] } }) => state.card
  );
  const gameState = useSelector((state: { game: Game }) => state.game);

  const [userTurn, setUserTurn] = useState(
    gameState.currentTurn === currentPlayer.id
  );

  function getPlayerCardList(player: Player): CardModel[] {
    return player.cardList.map((cardId) => {
      return allCards.cards.find((card) => card.id === cardId) as CardModel;
    });
  }

  function handleAttack() {
    console.log("Attaque");
  }

  function handleEndTurn() {
    socket.emit("endTurn", gameState.currentTurn);
  }

  useEffect(() => {
    socket.on("updateGameState", (data: Game) => {
      dispatch(setGame(data));
      setUserTurn(gameState.currentTurn === currentPlayer.id);
    });
    return () => {
      socket.off("updateGameState");
    };
  }, [socket, gameState, dispatch, currentPlayer.id]);

  return (
    <Paper
      elevation={3}
      sx={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "20px",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Adversaire */}
      <Box sx={{ marginBottom: "20px" }}>
        <Grid container spacing={2} alignItems="center">
          {/* Avatar et nom */}
          <Grid item xs={2}>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6">{opponent.login}</Typography>
              <Box sx={{ marginTop: "10px" }}>
                <LinearProgress
                  variant="determinate"
                  value={opponent.actionPoints * 10}
                  sx={{
                    backgroundColor: "#e0e0e0",
                    "& .MuiLinearProgress-bar": { backgroundColor: "#1e88e5" },
                  }}
                />
                <Typography variant="caption">
                  Action Points: {opponent.actionPoints}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Cartes en main */}
          <Grid item xs={8}>
            <Grid container spacing={2}>
              {getPlayerCardList(opponent).map((card: CardModel) => (
                <Grid item xs={3} key={`opponent-card-${card.id}`}>
                  <CardGame
                    small={true}
                    card={card}
                    OnClickerEvent={() => {}}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Carte active */}
          <Grid item xs={2}>
            <Box
              sx={{
                height: 150,
                backgroundColor: "#e0e0e0",
                borderRadius: 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                fontSize: "14px",
              }}
            >
              Carte Active
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Boutons d'Action */}
      <Box sx={{ textAlign: "center", margin: "20px 0" }}>
        <Button
          variant="contained"
          color="primary"
          sx={{ marginRight: "10px" }}
          disabled={!userTurn}
          onClick={handleAttack}
        >
          Attaquer
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          disabled={!userTurn}
          onClick={handleEndTurn}
        >
          Passer le Tour
        </Button>
      </Box>

      {/* Joueur */}
      <Box sx={{ marginTop: "20px" }}>
        <Grid container spacing={2} alignItems="center">
          {/* Avatar et nom */}
          <Grid item xs={2}>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h6">Vous</Typography>
              <Box sx={{ marginTop: "10px" }}>
                <LinearProgress
                  variant="determinate"
                  value={currentPlayer.actionPoints * 10}
                  sx={{
                    backgroundColor: "#e0e0e0",
                    "& .MuiLinearProgress-bar": { backgroundColor: "#1e88e5" },
                  }}
                />
                <Typography variant="caption">
                  Action Points: {currentPlayer.actionPoints}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Cartes en main */}
          <Grid item xs={8}>
            <Grid container spacing={2}>
              {getPlayerCardList(currentPlayer).map((card: CardModel) => (
                <Grid item xs={3} key={`player-card-${card.id}`}>
                  <CardGame
                    small={true}
                    card={card}
                    OnClickerEvent={() => {}}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Carte active */}
          <Grid item xs={2}>
            <Box
              sx={{
                height: 150,
                backgroundColor: "#e0e0e0",
                borderRadius: 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                fontSize: "14px",
              }}
            >
              Carte Active
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
