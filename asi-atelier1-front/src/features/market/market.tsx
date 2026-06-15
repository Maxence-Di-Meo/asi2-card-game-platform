import { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import agent from "../../features/api/agent";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  CircularProgress,
  TableSortLabel,
} from "@mui/material";
import CardModel from "../../app/model/Card";
import { useDispatch, useSelector } from "react-redux";
import { setUser, UserState } from "../../app/stores/UserSlice";

export default function Market() {
  const { type } = useParams<{ type: string }>();

  const [selectedCard, setSelectedCard] = useState<CardModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState<{ key: keyof CardModel; direction: "asc" | "desc" } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [cards, setCards] = useState<CardModel[]>([]);

  const user = useSelector((state: { user: UserState }) => state.user.user);
  const dispatch = useDispatch();

  const sortedCards = useMemo(() => {
    if (!sortConfig) return cards;

    return [...cards].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [cards, sortConfig]);

  const handleSort = (key: keyof CardModel) => {
    setSortConfig((prev) =>
      prev?.key === key && prev.direction === "asc"
        ? { key, direction: "desc" }
        : { key, direction: "asc" }
    );
  };

  const fetchUserAndCards = async () => {
    try {
      if (type === "sell" && user) {
        const userResponse = await agent.user.getUser(user.id);
        const cardPromises = userResponse.cardList.map((cardId: number) =>
          agent.card.getCard(cardId)
        );
        const cardsResponse = await Promise.all(cardPromises);
        setCards(cardsResponse);
      } else if (type === "buy") {
        const cardsResponse = await agent.store.allmarketCards();
        setCards(cardsResponse);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching user or cards:", err);
      setError("Failed to load data. Please try again later.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserAndCards();
    setSuccessMessage(null);
  }, [type, user]);

  const filteredData =
    type === "buy"
      ? sortedCards
      : sortedCards.filter((card) => user?.cardList.includes(card.id));

  const handleSellCard = async () => {
    if (selectedCard && user) {
      const updatedUser = { ...user, cardList: user.cardList.filter((cardId) => cardId !== selectedCard.id) };
      try {
        await agent.store.sell({
          user_id: user.id as number,
          card_id: selectedCard.id,
        });
        setSuccessMessage("Card sold successfully!");
        dispatch(setUser(updatedUser));
        fetchUserAndCards(); 
      } catch (err) {
        console.error("Error selling card:", err);
        setError("Failed to sell card. Please try again later.");
      }
    }
  };
  
  const handleBuyCard = async () => {
    if (selectedCard && user) {
      const updatedUser = { ...user, cardList: [...user.cardList, selectedCard.id] };
      try {
        await agent.store.buy({
          user_id: user.id as number,
          card_id: selectedCard.id,
        });
        setSuccessMessage("Card bought successfully!");
        dispatch(setUser(updatedUser));
        fetchUserAndCards(); // Refresh cards after buying
      } catch (err) {
        console.error("Error buying card:", err);
        setError("Failed to buy card. Please try again later.");
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: "center", marginTop: 4 }}>
        <Typography variant="h6" color="error">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: "100% !important", margin: 0 }}>
      <Typography variant="h5" gutterBottom>
        {type === "buy" ? "Marketplace" : "Cards to Sell"}
      </Typography>

      {successMessage && (
        <Box sx={{ textAlign: "center", marginTop: 4 }}>
          <Typography variant="h6" color="success">
            {successMessage}
          </Typography>
        </Box>
      )}

      <Grid container spacing={2}>
        {/* Table Section */}
        <Grid item xs={12} md={selectedCard ? 8 : 12}>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  {["name", "description", "family", "hp", "energy", "defence", "attack", "price"].map(
                    (column) => (
                      <TableCell key={column} align={column === "description" ? "center" : "right"}>
                        <TableSortLabel
                          active={sortConfig?.key === column}
                          direction={sortConfig?.key === column ? sortConfig.direction : "asc"}
                          onClick={() => handleSort(column as keyof CardModel)}
                        >
                          {column.charAt(0).toUpperCase() + column.slice(1)}
                        </TableSortLabel>
                      </TableCell>
                    )
                  )}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.map((card: CardModel) => (
                  <TableRow
                    key={card.id}
                    hover
                    sx={{ cursor: "pointer" }}
                    onClick={() => setSelectedCard(card)} 
                  >
                    <TableCell>{card.name}</TableCell>
                    <TableCell align="center">{card.description}</TableCell>
                    <TableCell align="center">{card.family}</TableCell>
                    <TableCell align="right">{card.hp}</TableCell>
                    <TableCell align="right">{card.energy}</TableCell>
                    <TableCell align="right">{card.defence}</TableCell>
                    <TableCell align="right">{card.attack}</TableCell>
                    <TableCell align="right">{card.price}$</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        {/* Card Details Section */}
        {selectedCard && (
          <Grid item xs={12} md={4}>
            <Card>
              <CardMedia
                component="img"
                height="256"
                image={selectedCard.imgUrl}
                alt={selectedCard.name}
              />
              <CardContent>
                <Typography variant="h5">{selectedCard.name}</Typography>
                <Typography variant="body2" color="textSecondary" sx={{ marginBottom: 2 }}>
                  {selectedCard.family}
                </Typography>
                <Typography variant="body1">{selectedCard.description}</Typography>
                <Box sx={{ marginTop: 2 }}>
                  <Typography>HP: {selectedCard.hp}</Typography>
                  <Typography>Energy: {selectedCard.energy}</Typography>
                  <Typography>Defense: {selectedCard.defence}</Typography>
                  <Typography>Attack: {selectedCard.attack}</Typography>
                  <Typography>Price: {selectedCard.price}$</Typography>
                </Box>
              </CardContent>
              <Button
                variant="contained"
                color="primary"
                sx={{ margin: 2 }}
                onClick={type === "sell" ? handleSellCard : handleBuyCard}
              >
                {type === "buy" ? "Buy Now" : "Sell Now"}
              </Button>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
