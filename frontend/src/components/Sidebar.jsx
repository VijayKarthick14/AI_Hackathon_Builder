import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Box, useTheme, Divider } from "@mui/material";
import { LayoutDashboard, Trophy, BrainCircuit, History, LogOut } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DRAWER_WIDTH = 260;

function Sidebar({ mobileOpen, onClose }) {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();
    const theme = useTheme();

    const menuItems = [
        { text: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
        { text: "Hackathons", icon: Trophy, path: "/hackathons" },
        { text: "AI Workspace", icon: BrainCircuit, path: "/workspace" },
        { text: "History", icon: History, path: "/history" },
    ];

    const handleNavigation = (path) => {
        navigate(path);
        if (onClose) onClose();
    };

    const handleLogout = () => {
        logout();
        navigate("/");
        if (onClose) onClose();
    };

    const drawerContent = (
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <Toolbar /> {/* Spacer to align with Navbar */}
            <Divider sx={{ opacity: 0.5 }} />
            <List sx={{ px: 2, py: 3, flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                        <ListItem key={item.text} disablePadding>
                            <ListItemButton
                                onClick={() => handleNavigation(item.path)}
                                sx={{
                                    borderRadius: 3,
                                    py: 1.5,
                                    px: 2,
                                    backgroundColor: isActive ? "rgba(170, 59, 255, 0.08)" : "transparent",
                                    color: isActive ? "primary.main" : "text.secondary",
                                    "&:hover": {
                                        backgroundColor: isActive ? "rgba(170, 59, 255, 0.12)" : "action.hover",
                                        color: isActive ? "primary.main" : "text.primary",
                                        "& .MuiListItemIcon-root": {
                                            color: isActive ? "primary.main" : "text.primary",
                                        }
                                    },
                                    transition: "all 0.2s ease-in-out",
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 40,
                                        color: isActive ? "primary.main" : "text.secondary",
                                        transition: "color 0.2s",
                                    }}
                                >
                                    <Icon size={20} />
                                </ListItemIcon>
                                <ListItemText
                                    primary={item.text}
                                    primaryTypographyProps={{
                                        fontWeight: isActive ? 700 : 500,
                                        fontSize: "0.95rem",
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
                
                <Box sx={{ mt: "auto", pt: 2 }}>
                    <Divider sx={{ mb: 2, opacity: 0.5 }} />
                    <ListItem disablePadding>
                        <ListItemButton
                            onClick={handleLogout}
                            sx={{
                                borderRadius: 3,
                                py: 1.5,
                                px: 2,
                                color: "error.main",
                                "&:hover": {
                                    backgroundColor: theme.palette.mode === "dark" ? "rgba(244, 67, 54, 0.08)" : "rgba(244, 67, 54, 0.04)",
                                    "& .MuiListItemIcon-root": {
                                        color: "error.main",
                                    }
                                },
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40, color: "error.main" }}>
                                <LogOut size={20} />
                            </ListItemIcon>
                            <ListItemText
                                primary="Logout"
                                primaryTypographyProps={{
                                    fontWeight: 600,
                                    fontSize: "0.95rem",
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                </Box>
            </List>
        </Box>
    );

    return (
        <Box
            component="nav"
            sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
        >
            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={onClose}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: "block", md: "none" },
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: DRAWER_WIDTH,
                        borderRight: "1px solid",
                        borderColor: "divider",
                        background: theme.palette.mode === "dark" ? "#0a0c1e" : "#ffffff",
                    },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Desktop Sidebar */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: "none", md: "block" },
                    "& .MuiDrawer-paper": {
                        boxSizing: "border-box",
                        width: DRAWER_WIDTH,
                        borderRight: "1px solid",
                        borderColor: "divider",
                        background: theme.palette.mode === "dark" ? "#0a0c1e" : "#ffffff",
                    },
                }}
                open
            >
                {drawerContent}
            </Drawer>
        </Box>
    );
}

export default Sidebar;
