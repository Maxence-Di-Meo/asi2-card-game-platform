import { useEffect } from "react";
import SocketSing from "../../app/socket/SocketSing";
import { Grid } from "@mui/material";
import MessageBox from "../chat/MessageBox";
import User from "../../app/model/User";
import GamezoneArena from "../gamezone/GamezoneArena";
import Game from "../../app/model/Game";
import { useDispatch, useSelector } from "react-redux";
import { setUserList } from "../../app/stores/UserSlice";
import agent from "../api/agent";
import { setGame } from "../../app/stores/GameSlice";

export default function GameZone() {
  const dispatch = useDispatch();
  const userAPI = agent.user;
  const socket = SocketSing.getInstance().getSocket();
  const game = useSelector((state: { game: Game }) => state.game);
  const userSlice = useSelector(
    (state: { user: { user: User; userList: User[] } }) => state.user
  );

  const opponent = game.players.find(
    (player) => player.id != userSlice.user.id
  );
  const currentPlayer = game.players.find(
    (player) => player.id == userSlice.user.id
  );

  const opponentUser = userSlice.userList.find(
    (user) => user.id == opponent?.id
  );

  useEffect(() => {
    socket.on("updateGameState", (data: Game) => {
      dispatch(setGame(data));
    });

    if (userSlice.userList.length === 0) {
      userAPI.allUsers().then((user) => {
        dispatch(setUserList(user));
      });
    }
  }, [socket, userSlice, userAPI, dispatch]);

  return (
    <Grid
      container
      sx={{
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      <Grid
        item
        sx={{
          width: "30%",
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        {opponentUser && <MessageBox inGame receiver={opponentUser} />}
      </Grid>

      <Grid
        item
        sx={{
          width: "70%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f5f5",
          boxSizing: "border-box",
        }}
      >
        <GamezoneArena opponent={opponent!} currentPlayer={currentPlayer!} />
      </Grid>
    </Grid>
  );
}
