import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box, InputAdornment, IconButton, Link, CircularProgress, useTheme } from "@mui/material";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const theme = useTheme();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        // Validation
        if (!email.trim() || !password.trim()) {
            toast.error("Please fill in all fields");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email address");
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
            toast.success("Welcome back!");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.detail || "Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="xs" sx={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Paper
                elevation={6}
                sx={{
                    p: 4,
                    width: "100%",
                    borderRadius: 5,
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.05)",
                    background: theme.palette.mode === "dark" 
                        ? "linear-gradient(135deg, rgba(20, 24, 45, 0.8) 0%, rgba(10, 12, 28, 0.8) 100%)" 
                        : "linear-gradient(135deg, #ffffff 0%, #fcfcff 100%)",
                }}
            >
                <Box textAlign="center" sx={{ mb: 4 }}>
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 850,
                            mb: 1,
                            background: "linear-gradient(45deg, #aa3bff 30%, #c084fc 90%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            letterSpacing: -1
                        }}
                    >
                        HackBuilder
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Sign in to start creating hackathons
                    </Typography>
                </Box>

                <Box component="form" onSubmit={handleLogin} noValidate>
                    <TextField
                        fullWidth
                        label="Email"
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Mail size={18} />
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: 3,
                            }
                        }}
                    />

                    <TextField
                        fullWidth
                        type={showPassword ? "text" : "password"}
                        label="Password"
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Lock size={18} />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: 3,
                            }
                        }}
                    />

                    <Button
                        fullWidth
                        variant="contained"
                        type="submit"
                        disabled={loading}
                        sx={{
                            mt: 4,
                            py: 1.5,
                            borderRadius: 3,
                            fontWeight: 700,
                            fontSize: "1rem",
                            boxShadow: "0 4px 20px rgba(170, 59, 255, 0.25)",
                            "&:hover": {
                                boxShadow: "0 6px 24px rgba(170, 59, 255, 0.35)",
                            }
                        }}
                    >
                        {loading ? <CircularProgress size={24} color="inherit" /> : "Sign In"}
                    </Button>
                </Box>

                <Box sx={{ mt: 3, textAlign: "center" }}>
                    <Typography variant="body2" color="textSecondary">
                        Don't have an account?{" "}
                        <Link component={RouterLink} to="/register" sx={{ fontWeight: 600, textDecoration: "none" }}>
                            Sign Up
                        </Link>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}

export default Login;