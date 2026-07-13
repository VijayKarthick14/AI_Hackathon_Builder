import { Card, CardContent, Typography, Box, Chip, IconButton, Tooltip, useTheme } from "@mui/material";
import { Edit2, Trash2, Calendar, Users, FileText, Award } from "lucide-react";

function HackathonCard({ hackathon, onEdit, onDelete }) {
    const theme = useTheme();

    return (
        <Card
            sx={{
                borderRadius: 4,
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.02)",
                border: "1px solid",
                borderColor: "divider",
                background: theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, rgba(20, 24, 45, 0.4) 0%, rgba(10, 12, 28, 0.4) 100%)"
                    : "linear-gradient(135deg, #ffffff 0%, #fcfcff 100%)",
                transition: "all 0.3s ease",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
                    borderColor: "primary.light",
                },
            }}
        >
            <CardContent sx={{ p: 3, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1.5 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3, pr: 2 }}>
                        {hackathon.name}
                    </Typography>
                    <Box display="flex" gap={0.5} sx={{ mt: -0.5, mr: -1 }}>
                        <Tooltip title="Edit Details">
                            <IconButton size="small" onClick={() => onEdit(hackathon)} color="primary">
                                <Edit2 size={16} />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Hackathon">
                            <IconButton size="small" onClick={() => onDelete(hackathon.id)} color="error">
                                <Trash2 size={16} />
                            </IconButton>
                        </Tooltip>
                    </Box>
                </Box>

                <Box display="flex" flexWrap="wrap" gap={1.5} sx={{ mb: 2 }}>
                    <Chip
                        icon={<Calendar size={14} />}
                        label={hackathon.duration}
                        size="small"
                        sx={{
                            backgroundColor: "action.hover",
                            fontWeight: 650,
                            borderRadius: 1.5,
                            "& .MuiChip-icon": { color: "primary.main" }
                        }}
                    />
                    <Chip
                        icon={<Users size={14} />}
                        label={`Max Team Size: ${hackathon.team_size}`}
                        size="small"
                        sx={{
                            backgroundColor: "action.hover",
                            fontWeight: 650,
                            borderRadius: 1.5,
                            "& .MuiChip-icon": { color: "primary.main" }
                        }}
                    />
                    {hackathon.score !== null && hackathon.score !== undefined && (
                        <Chip
                            icon={<Award size={14} />}
                            label={`Judge Score: ${hackathon.score}/100`}
                            color="primary"
                            variant="outlined"
                            size="small"
                            sx={{
                                fontWeight: 700,
                                borderRadius: 1.5,
                                "& .MuiChip-icon": { color: "primary.main" }
                            }}
                        />
                    )}
                </Box>

                <Typography variant="body2" sx={{ color: "text.secondary", mb: 2.5, flexGrow: 1, lineHeight: 1.6 }}>
                    {hackathon.description}
                </Typography>

                {hackathon.problem_statement && (
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 2.5,
                            backgroundColor: theme.palette.mode === "dark" ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)",
                            border: "1px solid",
                            borderColor: "divider",
                        }}
                    >
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, display: "flex", alignItems: "center", gap: 0.8, color: "text.primary" }}>
                            <FileText size={14} color={theme.palette.primary.main} />
                            Problem Statement
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", lineHeight: 1.5 }}>
                            {hackathon.problem_statement.length > 120
                                ? `${hackathon.problem_statement.substring(0, 120)}...`
                                : hackathon.problem_statement}
                        </Typography>
                    </Box>
                )}
            </CardContent>
        </Card>
    );
}

export default HackathonCard;
