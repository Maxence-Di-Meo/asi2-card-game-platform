import { useState, type ChangeEvent, type FormEvent } from "react";
import { TextField, Button, Grid, Box, Typography, Link } from "@mui/material";
import { useDispatch } from "react-redux";
import { setUser } from "../../app/stores/UserSlice";
import { useNavigate } from "react-router-dom";
import agent from "../api/agent";
import User from "../../app/model/User";

export default function SignUpForm() {
  const [formDataNew, setFormDataNew] = useState({
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
  });

  const userApi = agent.user;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormDataNew((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (formDataNew.password !== formDataNew.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    } else {
      userApi.createUser(new User({
        id: 0,
        login: formDataNew.firstName,
        pwd: formDataNew.password,
        account: 0,
        lastName: formDataNew.lastName,
        surName: formDataNew.firstName[0] + "." + formDataNew.lastName,
        email:
          formDataNew.firstName[0] +
          "." +
          formDataNew.lastName +
          "@example.com",
        cardList: [0],
      }));
    }

    setError(null);

    const user = new User({
        id: 0,
        login: formDataNew.firstName,
        pwd: formDataNew.password,
        account: 0,
        lastName: formDataNew.lastName,
        surName: formDataNew.firstName[0] + "." + formDataNew.lastName,
        email:
          formDataNew.firstName[0] +
          "." +
          formDataNew.lastName +
          "@example.com",
        cardList: [0],
      });

    if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    }
    dispatch(setUser(user));
    navigate("/home");
  };

  return (
    <Box sx={{ maxWidth: 400, margin: "auto", padding: 2 }}>
      <Typography variant="h5" gutterBottom>
        Inscription
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Prénom"
              name="firstName"
              value={formDataNew.firstName}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Nom"
              name="lastName"
              value={formDataNew.lastName}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Mot de passe"
              name="password"
              type="password"
              value={formDataNew.password}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Confirmer le mot de passe"
              name="confirmPassword"
              type="password"
              value={formDataNew.confirmPassword}
              onChange={handleChange}
              required
            />
          </Grid>
          {error && (
            <Grid item xs={12}>
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            </Grid>
          )}
          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary" fullWidth>
              S'inscrire
            </Button>
          </Grid>
          {/* New Login Link */}
          <Grid item xs={12}>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", marginTop: 2 }}
            >
              Déjà inscrit ?{" "}
              <Link
                href="/login"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/login");
                }}
                sx={{ cursor: "pointer" }}
              >
                Connectez-vous ici
              </Link>
            </Typography>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
