class GameDao {
  constructor() {
    this.games = [];
  }

  addGame(game) {
    this.games.push(game);
  }

  getGame(id) {
    if (id) {
      return this.games.find((game) => game.id === id);
    }
  }

  getGames() {
    return this.games;
  }

  delGame(id) {
    this.games = this.games.filter((game) => game.id !== id);
  }

  getAvailableGame() {
    return this.games.find((game) =>
      game.state.players.some((player) => player === null)
    );
  }
}

export default new GameDao();
