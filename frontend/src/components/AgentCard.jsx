import { Card, CardContent, Typography, Button, Box, Chip, useTheme, LinearProgress } from "@mui/material";
import { Sparkles } from "lucide-react";

function AgentCard({ name, description, icon: Icon, onClick, loading, hasOutput }) {
    const theme = useTheme();

    return (
        <Card
            sx={{
                borderRadius: 4,
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.02)",
                border: "1px solid",
                borderColor: hasOutput ? "primary.main" : "divider",
                background: theme.palette.mode === "dark" 
                    ? "linear-gradient(135deg, rgba(20, 24, 45, 0.5) 0%, rgba(10, 12, 28, 0.5) 100%)" 
                    : "linear-gradient(135deg, #ffffff 0%, #f9f9ff 100%)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: theme.palette.mode === "dark"
                        ? "0 8px 30px rgba(170, 59, 255, 0.12)"
                        : "0 8px 30px rgba(0, 0, 0, 0.06)",
                    borderColor: hasOutput ? "primary.main" : "primary.light",
                }
            }}
        >
            <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box
                        sx={{
                            p: 1.5,
                            borderRadius: 3,
                            backgroundColor: hasOutput ? "rgba(170, 59, 255, 0.1)" : "action.hover",
                            color: hasOutput ? "primary.main" : "text.secondary",
                            display: "flex",
                        }}
                    >
                        {Icon && <Icon size={24} />}
                    </Box>
                    {hasOutput && (
                        <Chip
                            label="Generated"
                            size="small"
                            color="primary"
                            variant="outlined"
                            sx={{ fontWeight: 600, fontSize: "0.75rem", borderRadius: 1.5 }}
                        />
                    )}
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {name}
                </Typography>

                <Typography variant="body2" sx={{ color: "text.secondary", mb: 3, flexGrow: 1, lineHeight: 1.5 }}>
                    {description}
                </Typography>

                {loading && (
                    <Box sx={{ width: "100%", mb: 2 }}>
                        <LinearProgress sx={{ borderRadius: 1 }} />
                    </Box>
                )}

                <Button
                    fullWidth
                    variant={hasOutput ? "outlined" : "contained"}
                    color="primary"
                    onClick={onClick}
                    disabled={loading}
                    startIcon={<Sparkles size={16} />}
                    sx={{
                        borderRadius: 2.5,
                        py: 1,
                        textTransform: "none",
                        fontWeight: 600,
                    }}
                >
                    {loading ? "Generating..." : hasOutput ? "Regenerate" : `Generate ${name.split(" ")[0]}`}
                </Button>
            </CardContent>
        </Card>
    );
}

export default AgentCard;
