import { createSlice } from "@reduxjs/toolkit";
import Message from "../model/Message";

export const messageSlice = createSlice({
  name: "msg",
  initialState: {
    messageMap: {} as Record<string, Message[]>,
  },
  reducers: {
    setMessageMap: (state, action) => {
      state.messageMap = action.payload;
    },
  },
});

export const { setMessageMap } = messageSlice.actions;

export default messageSlice.reducer;
