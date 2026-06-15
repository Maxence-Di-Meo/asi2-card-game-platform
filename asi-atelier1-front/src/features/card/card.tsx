import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

export default function CardGenerator() {
  const [formData, setFormData] = useState({
    imagePrompt: "",
    descriptionPrompt: "",
    agreeToTerms: false,
  });

  const [generatedCard, setGeneratedCard] = useState<any | null>(null);

  // Handle input and checkbox changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Generate a new card
  const handleGenerate = () => {
    if (!formData.agreeToTerms) {
      alert("You must agree to the terms and conditions!");
      return;
    }

    // Example generated card data
    const newCard = {
      name: "Generated Card",
      description: formData.descriptionPrompt || "Default description",
      family_name: "Fantasy",
      hp: Math.floor(Math.random() * 100),
      energy: Math.floor(Math.random() * 100),
      attack: Math.floor(Math.random() * 50),
      defense: Math.floor(Math.random() * 50),
      img_src:
        formData.imagePrompt ||
        "https://via.placeholder.com/150", // Placeholder or provided image URL
    };

    setGeneratedCard(newCard);
  };

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h5" gutterBottom>
        Create a New Card
      </Typography>
      <Box component="form">
        <TextField
          fullWidth
          label="Image Prompt"
          name="imagePrompt"
          value={formData.imagePrompt}
          onChange={handleChange}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Description Prompt"
          name="descriptionPrompt"
          value={formData.descriptionPrompt}
          onChange={handleChange}
          margin="normal"
        />
        <Box sx={{ display: "flex", alignItems: "center", marginY: 2 }}>
          <Checkbox
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
          />
          <Typography>I agree to the Terms and Conditions</Typography>
        </Box>
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={handleGenerate}
        >
          Generate
        </Button>
      </Box>

      {generatedCard && (
        <Box sx={{ marginTop: 4 }}>
          <Typography variant="h6">Generated Card</Typography>
          <Grid container justifyContent="center">
            <Grid item xs={12} md={4}>
              <Card>
                <CardMedia
                  component="img"
                  height="140"
                  image={generatedCard.img_src}
                  alt={generatedCard.name}
                />
                <CardContent>
                  <Typography variant="h5">{generatedCard.name}</Typography>
                  <Typography variant="subtitle2">
                    Family: {generatedCard.family_name}
                  </Typography>
                  <Typography variant="body2" sx={{ marginY: 2 }}>
                    {generatedCard.description}
                  </Typography>
                  <Box>
                    <Typography>HP: {generatedCard.hp}</Typography>
                    <Typography>Energy: {generatedCard.energy}</Typography>
                    <Typography>Attack: {generatedCard.attack}</Typography>
                    <Typography>Defense: {generatedCard.defense}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      )}
    </Box>
  );
}
