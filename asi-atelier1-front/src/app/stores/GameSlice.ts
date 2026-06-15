import { createSlice } from "@reduxjs/toolkit";
import Game from "../model/Game";

const initialState: Game = {
  players: [],
  currentTurn: 0,
  log: [],
};

export const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    setGame: (state, action) => {
      state.players = action.payload.players;
      state.currentTurn = action.payload.currentTurn;
      state.log = action.payload.log;
    },
  },
});

export const { setGame } = gameSlice.actions;

export default gameSlice.reducer;
