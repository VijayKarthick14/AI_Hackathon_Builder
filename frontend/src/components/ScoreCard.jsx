import { Card, CardContent, Typography, Box, useTheme } from "@mui/material";

function ScoreCard({ title, value, icon: Icon, color = "primary.main", description }) {
    const theme = useTheme();
    
    return (
        <Card
            sx={{
                borderRadius: 4,
                boxShadow: "0 8px 30px rgba(0, 0, 0, 0.03)",
                border: "1px solid",
                borderColor: "divider",
                background: theme.palette.mode === "dark" 
                    ? "linear-gradient(135deg, rgba(25, 28, 48, 0.7) 0%, rgba(15, 18, 36, 0.7) 100%)" 
                    : "linear-gradient(135deg, #ffffff 0%, #fcfcff 100%)",
                backdropFilter: "blur(20px)",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                position: "relative",
                overflow: "hidden",
                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: theme.palette.mode === "dark"
                        ? "0 12px 40px rgba(170, 59, 255, 0.15)"
                        : "0 12px 40px rgba(0, 0, 0, 0.08)",
                    borderColor: color,
                },
                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "4px",
                    height: "100%",
                    backgroundColor: color,
                }
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box>
                        <Typography variant="subtitle2" sx={{ color: "text.secondary", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.8, mb: 1 }}>
                            {title}
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, letterSpacing: -1 }}>
                            {value}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 3,
                            backgroundColor: theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
                            color: color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        {Icon && <Icon size={28} />}
                    </Box>
                </Box>
                {description && (
                    <Typography variant="body2" sx={{ color: "text.secondary", mt: 1, display: "block" }}>
                        {description}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}

export default ScoreCard;
