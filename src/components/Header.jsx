// src/components/Header.jsx
import { Link, useNavigate, useLocation } from "react-router-dom";
import { isAuthenticated, logout } from "../utils/auth";

export default function Header() {
    const navigate = useNavigate();
    const authed = isAuthenticated();
    const { pathname } = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header style={{
            position: "sticky", top: 0, zIndex: 1000,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "16px 24px", background: "#1f2937", color: "white"
        }}>
            <h2 style={{ margin: 0 }}>User Admin</h2>

            <nav style={{ display: "flex", gap: 12, alignItems: "center", marginRight: '45px'}}>
                {authed && (
                    <>
                        <Link to="/" style={link}>Lista</Link>
                        <Link to="/userForm" style={link}>Crear</Link>
                    </>
                )}
                {!authed && pathname !== "/login" && (
                    <Link to="/login" style={link}>Login</Link>
                )}
                {authed && (
                    <button onClick={handleLogout} style={logoutBtn}>Logout</button>
                )}
            </nav>
        </header>
    );
}

const link = {
    color: "white",
    textDecoration: "none",
    background: "rgba(255,255,255,0.1)",
    padding: "6px 10px",
    borderRadius: 6,
    fontWeight: 500
};

const logoutBtn = {
    background: "#ef4444",
    color: "white",
    border: 0,
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600
};
