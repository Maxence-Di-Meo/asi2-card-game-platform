import { useNavigate } from "react-router-dom";
import WaitingPage from "./WaitingPage";
import GameZone from "./Gamezone";
import { useEffect, useState } from "react";
import SocketSing from "../../app/socket/SocketSing";
import { toast, ToastOptions } from "react-toastify";
import User from "../../app/model/User";
import { useDispatch, useSelector } from "react-redux";
import { setGame } from "../../app/stores/GameSlice";

const toastConfig = {
  position: "bottom-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "light",
};

export default function Game() {
  const [gameCreated, setgameCreated] = useState(false);
  const [gameStarted, setgameStarted] = useState(false);
  const user = useSelector(
    (state: { user: { user: User } }) => state.user.user
  );
  const dispatch = useDispatch();
  const socket = SocketSing.getInstance().getSocket();
  const navigate = useNavigate();

  useEffect(() => {
    socket.on("gameInfo", (data) => {
      if (data.message == "You joined the game!") {
        toast.success(data.message, toastConfig as ToastOptions);
        setgameCreated(true);
      }
    });

    socket.on("gameLaunched", (gameState) => {
      dispatch(setGame(gameState));
      setgameStarted(true);
    });
  }, [socket]);

  function handleStopMatchmaking() {
    socket.emit("cancelGame", user.id);
    navigate("/home");
  }

  if (gameCreated) {
    if (gameStarted) {
      return <GameZone />;
    }
    return (
      <WaitingPage
        mainText="Finding an opponent"
        secondaryText="Searching for the strongest player..."
        buttonText="Cancel Matchmaking"
        chooseCard={false}
        changeLoading={() => handleStopMatchmaking()}
      />
    );
  }

  return (
    <WaitingPage
      mainText="Chose your set of cards (5)"
      secondaryText=""
      buttonText="Cancel Game Creation"
      chooseCard
      changeLoading={() => navigate("/home")}
    />
  );
}
