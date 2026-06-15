import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UserSlice";
import messageReducer from "./MessageSlice";
import gameReducer from "./GameSlice";
import cardReducer from "./CardSlice";

export default configureStore({
  reducer: {
    user: userReducer,
    msg: messageReducer,
    game: gameReducer,
    card: cardReducer,
  },
});
