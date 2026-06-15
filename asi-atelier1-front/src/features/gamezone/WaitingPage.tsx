import { Box, CircularProgress, Typography, Button } from "@mui/material";
import CardChose from "./CardChose";
import { useEffect } from "react";
import SocketSing from "../../app/socket/SocketSing";
import User from "../../app/model/User";
import { useSelector } from "react-redux";

interface Props {
  changeLoading: () => void;
  chooseCard: boolean;
  mainText: string;
  secondaryText: string;
  buttonText: string;
}

export default function WaitingPage({
  changeLoading,
  mainText,
  secondaryText,
  buttonText,
  chooseCard,
}: Props) {
  const socket = SocketSing.getInstance().getSocket();
  const user = useSelector(
    (state: { user: { user: User } }) => state.user.user
  );

  useEffect(() => {
    socket.emit("new user", user.login);
  }, [socket, user.login]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f0f0f0",
      }}
    >
      <Typography
        sx={{
          marginBottom: "16px",
          fontSize: "1.5rem",
          fontWeight: "bold",
          color: "#3f51b5",
        }}
      >
        {mainText}
      </Typography>
      {!chooseCard ? (
        <>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <CircularProgress size={60} color="primary" />
          </Box>

          <Typography
            variant="body1"
            color="textSecondary"
            sx={{ marginBottom: "16px" }}
          >
            {secondaryText}
          </Typography>
        </>
      ) : (
        <CardChose />
      )}
      <Button
        sx={{
          marginTop: "16px",
          backgroundColor: "#3f51b5",
          color: "#fff",
          "&:hover": {
            backgroundColor: "#303f9f",
          },
        }}
        variant="contained"
        onClick={() => changeLoading()}
      >
        {buttonText}
      </Button>
    </Box>
  );
}
