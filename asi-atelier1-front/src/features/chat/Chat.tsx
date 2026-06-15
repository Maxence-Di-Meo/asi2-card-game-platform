import { Button, Grid, Box, Typography } from "@mui/material";
import MessageBox from "./MessageBox";
import agent from "../api/agent";
import { useDispatch, useSelector } from "react-redux";
import { setUserList } from "../../app/stores/UserSlice";
import { useEffect, useState } from "react";
import User from "../../app/model/User";

const blankUser = new User({
  id: 0,
  login: "",
  pwd: "",
  account: 0,
  lastName: "",
  surName: "",
  email: "",
  cardList: [],
});

export default function ChatInterface() {
  const [receiver, setReceiver] = useState(blankUser);
  const userAPI = agent.user;
  const dispatch = useDispatch();

  const userList = useSelector(
    (state: { user: { userList: User[] } }) => state.user.userList
  );

  const userMe = useSelector(
    (state: { user: { user: User } }) => state.user.user
  );

  useEffect(() => {
    if (userList.length === 0) {
      userAPI.allUsers().then((user) => {
        dispatch(setUserList(user));
      });
    }
  }, [userList, userAPI, dispatch]);

  return (
    <Grid container style={{ height: "100vh", overflow: "hidden" }}>
      <Grid
        item
        xs={3}
        style={{
          borderRight: "1px solid #ddd",
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "relative",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              position: "sticky",
              top: 0,
              zIndex: 1,
              backgroundColor: "#fff",
              borderBottom: "1px solid #ddd",
              padding: 2,
            }}
          >
            <Typography variant="h6" sx={{ textAlign: "center" }}>
              Select a receiver
            </Typography>
          </Box>
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              padding: 2,
            }}
          >
            {userList.map((user) =>
              user.id !== receiver.id || user.id !== userMe.id ? (
                <Button
                  variant="outlined"
                  key={user.id}
                  fullWidth
                  onClick={() => setReceiver(user)}
                  sx={{ marginBottom: 1 }}
                >
                  {user.login} - {user.id}
                </Button>
              ) : null
            )}
          </Box>
        </Box>
      </Grid>
      <Grid item xs={9} style={{ height: "100vh", display: "flex" }}>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 2,
          }}
        >
          {receiver.login !== "" && <MessageBox receiver={receiver} />}
        </Box>
      </Grid>
    </Grid>
  );
}
