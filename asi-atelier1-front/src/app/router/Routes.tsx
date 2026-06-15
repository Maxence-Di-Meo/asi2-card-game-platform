import { createBrowserRouter, Navigate, RouteObject } from "react-router-dom";
import App from "../../App";
import LogInForm from "../../features/user/LogInForm";
import SignUpForm from "../../features/user/SignUpForm";
import NotFound from "../layout/NotFound";
import Home from "../../features/home/home";
import Market from "../../features/market/market";
import CardGenerator from "../../features/card/card";
import ChatInterface from "../../features/chat/Chat";
import GameZone from "../../features/gamezone/Gamezone";
import Game from "../../features/gamezone/Game";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/login", element: <LogInForm /> },
      { path: "/chat", element: <ChatInterface /> },
      { path: "/chat", element: <ChatInterface /> },
      { path: "/signup", element: <SignUpForm /> },
      { path: "/home", element: <Home /> },
      { path: "market/:type", element: <Market /> },
      { path: "cardcreationform", element: <CardGenerator /> },
      { path: "matchmaking", element: <Game /> },

      { path: "chat", element: <ChatInterface /> },
      { path: "gamezone", element: <GameZone /> },

      { path: "/not-found", element: <NotFound /> },
      { path: "*", element: <Navigate replace to="/not-found" /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
