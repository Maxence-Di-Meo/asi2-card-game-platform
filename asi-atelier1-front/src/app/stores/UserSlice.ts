import { createSlice } from "@reduxjs/toolkit";
import User from "../model/User";

export interface UserState {
  user: User | null; // 'user' peut être un utilisateur ou null si non défini
  userList: User[]; // 'userList' est un tableau d'objets User
}

const initialState: UserState = {
  user: null,
  userList: [],
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setUserList: (state, action) => {
      state.userList = action.payload as User[];
    },
  },
});

export const { setUser, setUserList } = userSlice.actions;

export default userSlice.reducer;
