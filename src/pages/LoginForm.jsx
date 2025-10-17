import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
    Container,
    Paper,
    Box,
    Typography,
    TextField,
    InputAdornment,
    IconButton,
    Alert,
} from "@mui/material";
import { LoadingButton } from "@mui/lab";
import { Visibility, VisibilityOff } from "@mui/icons-material";

export default function LoginForm() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPwd, setShowPwd] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        if (!email || !password) {
            setError("Ingresa tu email y contraseña.");
            return;
        }

        try {
            setLoading(true);
            const { data } = await axios.post(
                "https://api.escuelajs.co/api/v1/auth/login",
                { email, password }
            );
            localStorage.setItem("access_token", data.access_token);
            localStorage.setItem("refresh_token", data.refresh_token);

            try {
                const profile = await axios.get(
                    "https://api.escuelajs.co/api/v1/auth/profile",
                    { headers: { Authorization: `Bearer ${data.access_token}` } }
                );
                localStorage.setItem("me", JSON.stringify(profile.data));
            } catch { }

            navigate("/");
        } catch (err) {
            console.error("Login error:", err);
            setError("Credenciales inválidas o error de conexión.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Paper
                variant="outlined"
                sx={{
                    p: 4,
                    borderRadius: 3,
                    bgcolor: "background.paper",
                    boxShadow: 6,
                }}
                component="form"
                onSubmit={handleSubmit}
            >
                <Typography variant="h5" align="center" fontWeight={700} gutterBottom>
                    Iniciar sesión
                </Typography>

                {error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {error}
                    </Alert>
                )}

                <Box sx={{ display: "grid", gap: 2 }}>
                    <TextField
                        label="Email"
                        type="email"
                        placeholder="john@mail.com"
                        fullWidth
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                    />

                    <TextField
                        label="Contraseña"
                        type={showPwd ? "text" : "password"}
                        placeholder="••••••••"
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        edge="end"
                                        onClick={() => setShowPwd((s) => !s)}
                                        aria-label={showPwd ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    >
                                        {showPwd ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <LoadingButton
                        type="submit"
                        loading={loading}
                        variant="contained"
                        size="large"
                        sx={{ mt: 1 }}
                    >
                        Ingresar
                    </LoadingButton>
                </Box>
            </Paper>
        </Container>
    );
}
