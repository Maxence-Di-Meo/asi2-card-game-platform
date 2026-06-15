import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import CardModel from "../../app/model/Card";

// Objet par défaut
const defaultCard: CardModel = {
  name: "Chong",
  description: "Createur de nike",
  family: "Nguyen",
  affinity: "Electrique",
  imgUrl:
    "https://s.alicdn.com/@sc04/kf/H146670673dcb44c5bec8eb3f6aa75172g.jpg_300x300.jpg",
  smallImgUrl: "default-small-img-url",
  id: 0,
  energy: 0,
  hp: 0,
  defence: 0,
  attack: 0,
  price: 0,
  userId: 0,
};

interface Props {
  OnClickerEvent: (card: CardModel) => void;
  card?: CardModel;
  small?: boolean;
}

export default function CardGame({ OnClickerEvent, card, small }: Props) {
  const cardReel = card || defaultCard;

  const roundToUnit = (num: number): number => {
    return Math.round(num);
  };

  return (
    <Card
      sx={{
        maxWidth: 300,
        backgroundColor: "#e0f7fa",
        borderRadius: 2,
        transition: "transform 0.4s ease-in-out",
        "&:hover": {
          boxShadow: "0 8px 16px rgba(116, 116, 116, 0.42)",
          transform: "scale(1.03)",
        },
      }}
      onClick={() => OnClickerEvent(cardReel)}
    >
      {!small && (
        <CardMedia
          component="img"
          image={cardReel.imgUrl}
          alt={cardReel.name}
          sx={{ height: 200, objectFit: "cover", backgroundColor: "#e0f7fa" }}
        />
      )}

      <CardContent>
        <Typography variant="h5" component="div" sx={{ fontWeight: "bold" }}>
          {cardReel.name}
        </Typography>
        {!small && (
          <>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {cardReel.family} | {cardReel.affinity}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {cardReel.description}
            </Typography>
          </>
        )}

        <Box display="flex" justifyContent="space-around" mt={2}>
          <Chip label={`HP: ${roundToUnit(cardReel.hp)}`} color="success" />

          <Chip
            label={`Attack: ${roundToUnit(cardReel.attack)}`}
            color="error"
          />

          <Chip
            label={`Defence: ${roundToUnit(cardReel.defence)}`}
            color="primary"
          />
        </Box>
      </CardContent>
    </Card>
  );
}
