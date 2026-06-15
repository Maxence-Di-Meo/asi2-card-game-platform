import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { AttachMoney } from "@mui/icons-material";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { UserState } from "../stores/UserSlice";
import NavButtons from "./NavButtons";

export default function TopBar() {
  const location = useLocation();
  const user = useSelector((state: { user: UserState }) => state.user);

  const createTitle = () => {
    const path = location.pathname;
    if (path === "/home") {
      return { title: "Home", subtitle: "Welcome to the market" };
    }
    if (path === "/market/buy") {
      return {
        title: "Buy cards",
        subtitle: "Browse available cards to complete your deck.",
      };
    }
    if (path === "/market/sell") {
      return {
        title: "Sell cards",
        subtitle: "Sell your cards to earn money.",
      };
    }
    if (path === "/login") {
      return {
        title: "Log in",
        subtitle: "Log in to play with cards.",
      };
    }
    if (path === "/signup") {
      return {
        title: "Create an account",
        subtitle: "Want to play with cards ?",
      };
    }
    if (path === "/cardcreationform") {
      return { title: "Card Generator", subtitle: "Design a new card" };
    }
    if (path === "/play") {
      return { title: "Play", subtitle: "Make your card fight" };
    }
    if (path === "/matchmaking") {
      return { title: "Play", subtitle: "Make your card fight" };
    }
    if (path === "/chat") {
      return { title: "Chat", subtitle: "Chat with your friends" };
    } else {
      return { title: "Not found", subtitle: "Page not found" };
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100vw", // Prevent horizontal overflow
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 2,
        position: "sticky",
        top: 0, // Stick to the top
        backgroundColor: "#fff", // Background to avoid transparency
        zIndex: 1000, // Ensure it appears above other elements
        marginBottom: 4,
        borderBottom: "1px solid #ccc",
        boxSizing: "border-box", // Include padding and border in element's width
      }}
    >
      {/* Page Title */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <AttachMoney sx={{ fontSize: 32 }} />
        <Box sx={{ marginLeft: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            {createTitle().title}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            {createTitle().subtitle}
          </Typography>
        </Box>
      </Box>

      {location.pathname != "/home" && user.user != null && <NavButtons />}

      {/* User Info */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AccountCircle sx={{ fontSize: 32 }} />
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
              {user.user?.login || "Not connected"}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {user.user?.account || "0"}$
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
