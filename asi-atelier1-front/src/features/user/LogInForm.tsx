import { Box, Typography, Grid, TextField, Button, Link } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../api/agent";
import { useDispatch } from "react-redux";
import { setUser } from "../../app/stores/UserSlice";

export default function LogInForm() {
  const navigate = useNavigate();
  const userApi = agent.user;
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    userApi.authUser(formData).then((res) => {
      const id = res;
      userApi.getUser(id).then((res) => {
        dispatch(setUser(res));
        localStorage.setItem("user", JSON.stringify(res));
        navigate("/home");
      });
    });
  };

  return (
    <Box sx={{ maxWidth: 400, margin: "auto", padding: 2 }}>
      <Typography variant="h5" gutterBottom>
        Connexion
      </Typography>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Prénom"
              name="username"
              value={formData.username}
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
              value={formData.password}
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
              Se connecter
            </Button>
          </Grid>

          <Grid item xs={12}>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", marginTop: 2 }}
            >
              Pas encore inscrit?{" "}
              <Link
                href="/signup"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/signup");
                }}
                sx={{ cursor: "pointer" }}
              >
                Inscrivez-vous ici
              </Link>
            </Typography>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
}
