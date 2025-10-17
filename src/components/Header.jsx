import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { isAuthenticated, logout } from "../utils/auth";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Stack,
    Box,
} from "@mui/material";

export default function Header() {
    const navigate = useNavigate();
    const authed = isAuthenticated();
    const { pathname } = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <AppBar position="sticky" elevation={2}>
            <Toolbar sx={{ gap: 2 }}>
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to={authed ? "/" : "/login"}
                    sx={{ color: "inherit", textDecoration: "none", fontWeight: 700 }}
                >
                    User Admin
                </Typography>

                <Box sx={{ flexGrow: 1 }} />

                <Stack direction="row" spacing={1}>
                    {authed && (
                        <>
                            <Button
                                color="inherit"
                                component={RouterLink}
                                to="/"
                                disableElevation
                            >
                                Lista
                            </Button>
                            <Button
                                color="inherit"
                                component={RouterLink}
                                to="/userForm"
                                disableElevation
                            >
                                Crear
                            </Button>
                            <Button
                                variant="contained"
                                color="error"
                                onClick={handleLogout}
                            >
                                Logout
                            </Button>
                        </>
                    )}

                    {!authed && pathname !== "/login" && (
                        <Button
                            color="inherit"
                            component={RouterLink}
                            to="/login"
                            disableElevation
                        >
                            Login
                        </Button>
                    )}
                </Stack>
            </Toolbar>
        </AppBar>
    );
}
