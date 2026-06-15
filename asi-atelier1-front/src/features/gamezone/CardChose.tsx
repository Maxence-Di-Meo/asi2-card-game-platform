import { useSelector } from "react-redux";
import User from "../../app/model/User";
import { Chip, Grid, Typography } from "@mui/material";
import CardModel from "../../app/model/Card";
import CardGame from "./CardGame";
import { useEffect, useState } from "react";
import SocketSing from "../../app/socket/SocketSing";

export default function CardChose() {
  const socket = SocketSing.getInstance().getSocket();
  const [selectedCards, setSelectedCard] = useState<CardModel[]>([]);
  const [selectedCardsID, setSelectedCardID] = useState<number[]>([]);
  const userSlice = useSelector(
    (state: { user: { user: User; userList: User[] } }) => state.user
  );

  const cards = useSelector(
    (state: { card: { cards: CardModel[] } }) => state.card
  );

  const userCards = cards.cards.filter((card) =>
    userSlice.user.cardList.includes(card.id)
  );

  function handleSelectCard(card: CardModel) {
    // Si la carte est déjà sélectionnée, on la retire, maximum 5 cartes
    if (selectedCards?.includes(card)) {
      setSelectedCard(selectedCards.filter((c) => c !== card));
      setSelectedCardID(selectedCardsID.filter((id) => id !== card.id));
    } else {
      if (selectedCards?.length === 5) {
        return;
      }
      setSelectedCard([...(selectedCards || []), card]);
      setSelectedCardID([...(selectedCardsID || []), card.id]);
    }
  }

  useEffect(() => {
    if (selectedCards.length >= 5) {
      const UserWithSelectedCards = new User(userSlice.user);
      UserWithSelectedCards.setCardList(selectedCardsID);
      socket.emit("manageGame", UserWithSelectedCards);
    }
  }, [selectedCards]);

  return (
    <Grid container spacing={1} sx={{ justifyContent: "center" }}>
      {userCards.map((card: CardModel) => (
        <Grid key={card.id} item>
          <CardGame
            small={true}
            card={card}
            OnClickerEvent={handleSelectCard}
          />
        </Grid>
      ))}
      <Grid item xs={12}>
        {selectedCards.length != 0 && (
          <Typography variant="h6" sx={{ textAlign: "center" }}>
            Cartes sélectionnées
          </Typography>
        )}
        <Grid container spacing={2} sx={{ justifyContent: "center", mt: 2 }}>
          {selectedCards?.map((card: CardModel) => (
            <Grid item key={card.id}>
              <Chip key={card.id} label={card.name}></Chip>
            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
}
