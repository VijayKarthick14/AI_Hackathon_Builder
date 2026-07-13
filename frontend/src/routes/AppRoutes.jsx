import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Box, Container } from "@mui/material";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Hackathons from "../pages/Hackathons";
import AIWorkspace from "../pages/AIWorkspace";
import History from "../pages/History";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

// Protected Route Component
function ProtectedRoute({ children }) {
    const { token, loading } = useAuth();

    if (loading) {
        return null; 
    }

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return children;
}

// Guest Route Component (accessible only when not logged in)
function GuestRoute({ children }) {
    const { token, loading } = useAuth();

    if (loading) {
        return null;
    }

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

// Layout wrapper for authenticated pages
function LayoutWrapper({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
            {/* Left Column: Sidebar Drawer */}
            <Sidebar mobileOpen={sidebarOpen} onClose={toggleSidebar} />
            
            {/* Right Column: Navbar at the top and Page Content underneath */}
            <Box
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    height: "100vh",
                    overflow: "hidden",
                    width: { xs: "100%", md: `calc(100% - 260px)` },
                    maxWidth: "100%",
                }}
            >
                <Navbar onToggleSidebar={toggleSidebar} />
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: { xs: 2, sm: 3, md: 4 },
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        overflowY: "auto",
                        overflowX: "hidden",
                    }}
                >
                    <Container
                        maxWidth="lg"
                        sx={{
                            width: "100%",
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        {children}
                    </Container>
                </Box>
            </Box>
        </Box>
    );
}

// Theme wrapper that listens to dark mode state from context
function AppThemeWrapper({ children }) {
    const { darkMode } = useAuth();

    const theme = createTheme({
        palette: {
            mode: darkMode ? "dark" : "light",
            primary: {
                main: "#aa3bff", // Purple accent
                light: "#c084fc",
                dark: "#7c1ecb",
            },
            secondary: {
                main: "#00f0ff", // Cyan accent
            },
            background: {
                default: darkMode ? "#070814" : "#f8f9fa",
                paper: darkMode ? "#0c0e24" : "#ffffff",
            },
            divider: darkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
        },
        typography: {
            fontFamily: "'Inter', 'Roboto', 'Outfit', sans-serif",
            h4: {
                fontWeight: 800,
                letterSpacing: "-0.5px",
            },
            h5: {
                fontWeight: 700,
                letterSpacing: "-0.3px",
            },
            h6: {
                fontWeight: 700,
            },
            button: {
                textTransform: "none",
                fontWeight: 600,
            },
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 10,
                        padding: "8px 16px",
                    },
                },
            },
            MuiCard: {
                styleOverrides: {
                    root: {
                        borderRadius: 16,
                    },
                },
            },
        },
    });

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
}

function AppRoutes() {
    return (
        <AuthProvider>
            <AppThemeWrapper>
                <BrowserRouter>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <GuestRoute>
                                    <Login />
                                </GuestRoute>
                            }
                        />
                        <Route
                            path="/register"
                            element={
                                <GuestRoute>
                                    <Register />
                                </GuestRoute>
                            }
                        />
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <LayoutWrapper>
                                        <Dashboard />
                                    </LayoutWrapper>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/hackathons"
                            element={
                                <ProtectedRoute>
                                    <LayoutWrapper>
                                        <Hackathons />
                                    </LayoutWrapper>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/workspace"
                            element={
                                <ProtectedRoute>
                                    <LayoutWrapper>
                                        <AIWorkspace />
                                    </LayoutWrapper>
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/history"
                            element={
                                <ProtectedRoute>
                                    <LayoutWrapper>
                                        <History />
                                    </LayoutWrapper>
                                </ProtectedRoute>
                            }
                        />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </AppThemeWrapper>
        </AuthProvider>
    );
}

export default AppRoutes;