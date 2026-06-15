import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import CardModel from "../model/Card";

export interface CardState {
  cards: CardModel[];
  marketCards: CardModel[];
}

const initialState: CardState = {
  cards: [],
  marketCards: [],
};

const cardSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {
    setCards: (state, action: PayloadAction<CardModel[]>) => {
      state.cards = action.payload;
    },
    setMarketCards: (state, action) => {
      state.marketCards = action.payload;
    },
  },
});

export const { setCards, setMarketCards } = cardSlice.actions;

export default cardSlice.reducer;