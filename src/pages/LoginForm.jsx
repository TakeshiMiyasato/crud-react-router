
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
            } catch {
            }

            navigate("/");
        } catch (err) {
            console.error("Login error:", err);
            setError("Credenciales inválidas o error de conexión.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={container}>
            <form onSubmit={handleSubmit} style={card}>
                <h2 style={{ margin: 0, marginBottom: 12, textAlign: "center" }}>
                    Iniciar sesión
                </h2>

                {error && (
                    <div style={errorBox}>
                        {error}
                    </div>
                )}

                <label style={label}>
                    <span style={labelText}>Email</span>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@mail.com"
                        autoComplete="username"
                        style={input}
                    />
                </label>

                <label style={label}>
                    <span style={labelText}>Contraseña</span>
                    <div style={{ position: "relative" }}>
                        <input
                            type={showPwd ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            style={ input }
                        />
                    </div>
                </label>

                <button type="submit" disabled={loading} style={submitBtn}>
                    {loading ? "Ingresando..." : "Ingresar"}
                </button>
            </form>
        </div>
    );
}

const container = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
};
const card = {
    width: "100%",
    maxWidth: 420,
    background: "#1f2937",
    color: "white",
    padding: 24,
    borderRadius: 12,
    border: "1px solid #374151",
    display: "grid",
    gap: 12,
};
const label = { display: "grid", gap: 6 };
const labelText = { fontSize: 12, color: "#cbd5e1" };
const input = {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #4b5563",
    outline: "none",
    background: "#111827",
    color: "white",
};
const eyeBtn = {
    position: "absolute",
    right: 8,
    top: 6,
    height: 32,
    width: 32,
    borderRadius: 8,
    border: "1px solid #4b5563",
    background: "#0b1220",
    color: "white",
    cursor: "pointer",
};
const submitBtn = {
    marginTop: 6,
    padding: "10px 12px",
    borderRadius: 8,
    border: 0,
    background: "#16a34a",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
};
const errorBox = {
    background: "#fecaca",
    color: "#7f1d1d",
    border: "1px solid #fca5a5",
    padding: "8px 10px",
    borderRadius: 8,
};

