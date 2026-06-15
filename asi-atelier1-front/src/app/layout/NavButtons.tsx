import {
  AttachMoney,
  ShoppingCart,
  Science,
  SportsEsports,
} from "@mui/icons-material";
import { Box, Grid, Button } from "@mui/material";
import ForumIcon from "@mui/icons-material/Forum";
import { useNavigate } from "react-router-dom";

export default function NavButtons() {
  const navigate = useNavigate();
  const loc = window.location.pathname;

  return (
    <Box>
      {/* Body */}
      <Grid container spacing={4} justifyContent="center">
        {loc != "/market/sell" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<AttachMoney />}
              onClick={() => navigate("/market/sell")}
              size="large"
            >
              Sell
            </Button>
          </Grid>
        )}
        {loc != "/market/buy" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<ShoppingCart />}
              onClick={() => navigate("/market/buy")}
              size="large"
            >
              Buy
            </Button>
          </Grid>
        )}
        {loc != "/cardcreationform" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Science />}
              onClick={() => navigate("/cardcreationform")}
              size="large"
            >
              Create
            </Button>
          </Grid>
        )}
        {loc != "/chat" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<ForumIcon />}
              onClick={() => navigate("/chat")}
              size="large"
            >
              Chat
            </Button>
          </Grid>
        )}
        {loc != "/matchmaking" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<SportsEsports />}
              onClick={() => navigate("/matchmaking")}
              size="large"
            >
              Play
            </Button>
          </Grid>
        )}
        {/* {loc != "/test" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<BugReport />}
              onClick={() => navigate("/test")}
              size="large"
            >
              Test
            </Button>
          </Grid>
        )}
        {loc != "/gamezone" && (
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<BugReport />}
              onClick={() => navigate("/gamezone")}
              size="large"
            >
              Gamezone
            </Button>
          </Grid>
        )} */}
      </Grid>
    </Box>
  );
}
