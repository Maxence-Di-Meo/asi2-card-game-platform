import { Container } from "@mui/material";
import TopBar from "./app/layout/TopBar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUser, setUserList, UserState } from "./app/stores/UserSlice";
import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import agent from "./features/api/agent";
import { setCards, setMarketCards } from "./app/stores/CardSlice";

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userStorage = localStorage.getItem("user");
  const user = useSelector((state: { user: UserState }) => state.user);
  const cards = useSelector(
    (state: { card: { cards: []; marketCards: [] } }) => state.card
  );

  useEffect(() => {
    dispatch(setUser(userStorage ? JSON.parse(userStorage) : null));
    if (user.userList.length === 0) {
      agent.user.allUsers().then((user) => {
        dispatch(setUserList(user));
      });
    }
    if (cards.cards.length === 0) {
      agent.card.allCards().then((cards) => {
        dispatch(setCards(cards));
      });
    }
    if (cards.marketCards.length === 0) {
      agent.store.allmarketCards().then((cards) => {
        dispatch(setMarketCards(cards));
      });
    }
    if (user.user == null && userStorage == null) {
      navigate("/login");
    } else {
      navigate("/home");
    }
  }, [dispatch, navigate, userStorage]);

  const loc = window.location.pathname;

  return (
    <>
      <TopBar />
      {loc != "/gamezone" && loc != "/game" && loc != "/matchmaking" ? (
        <Container>
          <Outlet />
          <ToastContainer
            position="bottom-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Slide}
          />
        </Container>
      ) : (
        <>
          <Outlet />
          <ToastContainer
            position="bottom-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Slide}
          />
        </>
      )}
    </>
  );
}

export default App;
