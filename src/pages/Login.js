import React, { useState } from "react";
import { Card, TextField, Button, Typography, Stack } from "@mui/material";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate("/profile");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created!");
      navigate("/profile");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Card style={{ padding: 30, width: 380, margin: "80px auto" }}>
      <Typography variant="h5" align="center" gutterBottom>
        Login
      </Typography>

      <Stack spacing={3}>
        <TextField
          label="Email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button variant="contained" onClick={handleLogin}>
          SIGN IN
        </Button>

        <Button variant="outlined" onClick={handleSignUp}>
          SIGN UP
        </Button>
      </Stack>
    </Card>
  );
}

export default Login; // ← THIS LINE IS CRITICAL