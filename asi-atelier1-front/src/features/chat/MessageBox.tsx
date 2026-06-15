import {
  Box,
  TextField,
  Button,
  Container,
  ListItem,
  List,
  Paper,
  styled,
  Typography,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import MessageBubble from "./MessageBubble";
import Message from "../../app/model/Message";
import { useEffect, useRef, useState } from "react";
import SocketSing from "../../app/socket/SocketSing";
import { useDispatch, useSelector } from "react-redux";
import User from "../../app/model/User";
import { setMessageMap } from "../../app/stores/MessageSlice";

const ChatContainer = styled(Paper)(({ theme }) => ({
  height: "70vh",
  display: "flex",
  flexDirection: "column",
  backgroundColor: theme.palette.grey[100],
}));

const MessagesContainer = styled(List)({
  flex: 1,
  overflow: "auto",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
});

const InputContainer = styled(Box)({
  padding: "20px",
  borderTop: "1px solid rgba(0, 0, 0, 0.12)",
});

interface Props {
  receiver: User;
  inGame?: boolean;
}

export default function MessageBox({ receiver, inGame }: Props) {
  const socket = SocketSing.getInstance().getSocket();
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef(null);

  const dispacth = useDispatch();

  const user = useSelector(
    (state: { user: { user: User } }) => state.user.user
  );

  const userList = useSelector(
    (state: { user: { userList: User[] } }) => state.user.userList
  );

  const getLoginFromId = (id: number) => {
    for (let i = 0; i < userList.length; i++) {
      if (userList[i].id == id) {
        return userList[i].login || "Unknown User";
      }
    }
  };

  const messageHistoryMap = useSelector(
    (state: { msg: { messageMap: Record<string, Message[]> } }) =>
      state.msg.messageMap
  );

  const handleNewMessage = (newMessage: Message) => {
    dispacth(
      setMessageMap({
        ...messageHistoryMap,
        [receiver.login]: [
          ...(messageHistoryMap[receiver.login] ?? []),
          newMessage,
        ],
      })
    );
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      (messagesEndRef.current as HTMLElement).scrollIntoView({
        behavior: "smooth",
      });
    }
    if (!user) return;

    socket.emit("new user", user.login);
    socket.emit("history", user.id, receiver.id); // sender, receiver

    socket.on("history", (history: Message[]) => {
      for (let i = 0; i < history.length; i++) {
        history[i] = {
          ...history[i],
          sender_name: getLoginFromId(history[i].sender) || "Unknown User",
          receiver_name: getLoginFromId(history[i].receiver) || "Unknown User",
        };
      }
      dispacth(
        setMessageMap({
          ...messageHistoryMap,
          [receiver.login]: history,
        })
      );
    });

    socket.on("new message", handleNewMessage);

    return () => {
      socket.off("new message", handleNewMessage);
    };
  }, []);

  if (!user) {
    return <></>;
  }

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessageForWS = {
        id: Date.now(),
        content: inputMessage,
        sender: user.id,
        receiver: receiver.id,
        timestamp: new Date().toISOString(),
        sender_name: user.login,
        receiver_name: receiver.login,
      };

      handleNewMessage(newMessageForWS);

      socket.emit("message", receiver.login, newMessageForWS);
      setInputMessage("");
    }
  };
  return (
    <Container maxWidth="md">
      {receiver.login != "" && (
        <Typography variant="h4" sx={{ textAlign: "center", margin: "20px 0" }}>
          Chat with {receiver.login}
        </Typography>
      )}
      <ChatContainer elevation={3}>
        <MessagesContainer>
          {(messageHistoryMap[receiver.login] ?? []).map((message) => (
            <ListItem
              key={message.id}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems:
                  message.sender == user.id ? "flex-end" : "flex-start",
              }}
            >
              <MessageBubble inGame= {inGame} message={message} />
            </ListItem>
          ))}
          <div ref={messagesEndRef} />
        </MessagesContainer>

        <InputContainer>
          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type your message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              size="small"
              aria-label="Message input field"
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              aria-label="Send message"
              sx={{ minWidth: "100px" }}
              endIcon={<SendIcon />}
            >
              Send
            </Button>
          </Box>
        </InputContainer>
      </ChatContainer>
    </Container>
  );
}
