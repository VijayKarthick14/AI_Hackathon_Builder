import { AppBar, Toolbar, Typography, IconButton, Box, Avatar, Tooltip, useTheme } from "@mui/material";
import { Sun, Moon, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar({ onToggleSidebar }) {
    const { user, logout, darkMode, setDarkMode } = useAuth();
    const theme = useTheme();

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                zIndex: (theme) => theme.zIndex.drawer + 1,
                borderBottom: "1px solid",
                borderColor: "divider",
                background: theme.palette.mode === "dark" ? "rgba(10, 12, 30, 0.8)" : "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(12px)",
                color: "text.primary",
            }}
        >
            <Toolbar sx={{ justifyContent: "space-between" }}>
                <Box display="flex" alignItems="center" gap={1}>
                    {onToggleSidebar && (
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={onToggleSidebar}
                            sx={{ mr: 1, display: { md: "none" } }}
                        >
                            <Menu size={20} />
                        </IconButton>
                    )}
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                        sx={{
                            fontWeight: 800,
                            letterSpacing: -0.5,
                            background: "linear-gradient(45deg, #aa3bff 30%, #c084fc 90%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        AI Hackathon Builder
                    </Typography>
                </Box>

                <Box display="flex" alignItems="center" gap={2}>
                    <Tooltip title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
                        <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit">
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </IconButton>
                    </Tooltip>

                    {user && (
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <Avatar
                                sx={{
                                    width: 32,
                                    height: 32,
                                    bgcolor: "primary.main",
                                    fontSize: "0.875rem",
                                    fontWeight: 700,
                                }}
                            >
                                {user.username ? user.username.charAt(0).toUpperCase() : "U"}
                            </Avatar>
                            <Box sx={{ display: { xs: "none", sm: "block" } }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                                    {user.username}
                                </Typography>
                                <Typography variant="caption" color="textSecondary" sx={{ display: "block" }}>
                                    {user.email}
                                </Typography>
                            </Box>
                            <Tooltip title="Logout">
                                <IconButton onClick={logout} color="error" sx={{ ml: 1 }}>
                                    <LogOut size={18} />
                                </IconButton>
                            </Tooltip>
                        </Box>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;
