import { Card, Typography } from "@mui/material";
import Message from "../../app/model/Message";
import { useSelector } from "react-redux";
import User from "../../app/model/User";

interface MessageBubbleProps {
  message: Message;
  inGame?: boolean;
}

export default function MessageBubble({ message, inGame }: MessageBubbleProps) {
  const user = useSelector(
    (state: { user: { user: User } }) => state.user.user
  );
  const isUser = user?.id === message.sender;

  function formatReadableDate(isoDate: string): string {
    const dateObject = new Date(isoDate);
    return dateObject.toLocaleString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <Card
      sx={{
        maxWidth: "70%",
        padding: "10px 15px",
        marginBottom: "10px",
        backgroundColor: (theme) =>
          isUser ? theme.palette.primary.main : theme.palette.background.paper,
        color: (theme) =>
          isUser
            ? theme.palette.primary.contrastText
            : theme.palette.text.primary,
        alignSelf: isUser ? "flex-end" : "flex-start",
        borderRadius: "12px",
        boxShadow: 2,
      }}
    >
      <Typography variant="overline" sx={{ opacity: 0.7 }}>
        {" "}
        {isUser ? "Vous" : message.sender_name}{" "}
      </Typography>
      <Typography variant="body1">{message.content}</Typography>
      {!inGame && (
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          {formatReadableDate(message.timestamp)}
        </Typography>
      )}
    </Card>
  );
}
