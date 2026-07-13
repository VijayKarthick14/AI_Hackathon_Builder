import { useEffect, useState } from "react";
import { Grid, Typography, Card, Button, Box, Table, TableBody, TableCell, TableContainer, TableRow, Paper, Chip, useTheme, Skeleton } from "@mui/material";
import { Trophy, BrainCircuit, FolderGit, Plus, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getHackathons } from "../services/hackathonService";
import { getAnalyses } from "../services/analysisService";
import ScoreCard from "../components/ScoreCard";
import ErrorComponent from "../components/ErrorComponent";

function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const theme = useTheme();

    const [stats, setStats] = useState({
        totalHackathons: 0,
        totalAnalyses: 0,
        totalProjects: 0,
    });
    const [recentHackathons, setRecentHackathons] = useState([]);
    const [recentAnalyses, setRecentAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadDashboardData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [hackathons, analyses] = await Promise.all([
                getHackathons(),
                getAnalyses(),
            ]);

            const totalHackathons = hackathons.length;
            const totalAnalyses = analyses.length;
            
            const uniquePrompts = new Set(analyses.map((a) => a.prompt.trim().toLowerCase()));
            const totalProjects = uniquePrompts.size;

            setStats({
                totalHackathons,
                totalAnalyses,
                totalProjects,
            });

            const sortedHackathons = [...hackathons]
                .sort((a, b) => b.id - a.id)
                .slice(0, 5);
            
            const sortedAnalyses = [...analyses]
                .sort((a, b) => b.id - a.id)
                .slice(0, 5);

            setRecentHackathons(sortedHackathons);
            setRecentAnalyses(sortedAnalyses);
        } catch (err) {
            console.error("Error loading dashboard data:", err);
            setError("Failed to load dashboard statistics. Make sure the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const [hackathons, analyses] = await Promise.all([
                    getHackathons(),
                    getAnalyses(),
                ]);

                if (!active) return;

                const totalHackathons = hackathons.length;
                const totalAnalyses = analyses.length;
                
                const uniquePrompts = new Set(analyses.map((a) => a.prompt.trim().toLowerCase()));
                const totalProjects = uniquePrompts.size;

                setStats({
                    totalHackathons,
                    totalAnalyses,
                    totalProjects,
                });

                const sortedHackathons = [...hackathons]
                    .sort((a, b) => b.id - a.id)
                    .slice(0, 5);
                
                const sortedAnalyses = [...analyses]
                    .sort((a, b) => b.id - a.id)
                    .slice(0, 5);

                setRecentHackathons(sortedHackathons);
                setRecentAnalyses(sortedAnalyses);
            } catch (err) {
                console.error("Error loading dashboard data in effect:", err);
                if (active) {
                    setError("Failed to load dashboard statistics. Make sure the backend is running.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        load();
        return () => {
            active = false;
        };
    }, []);

    if (error) {
        return <ErrorComponent message={error} onRetry={loadDashboardData} />;
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            {/* Welcome Banner */}
            <Card
                sx={{
                    p: { xs: 3, sm: 4 },
                    mb: 4,
                    borderRadius: 5,
                    position: "relative",
                    overflow: "hidden",
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.02)",
                    background: theme.palette.mode === "dark"
                        ? "linear-gradient(135deg, rgba(170, 59, 255, 0.15) 0%, rgba(10, 12, 28, 0.6) 100%)"
                        : "linear-gradient(135deg, rgba(170, 59, 255, 0.05) 0%, #ffffff 100%)",
                }}
            >
                <Box sx={{ position: "relative", zIndex: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, letterSpacing: -0.5 }}>
                        Welcome back, {user?.username || "Builder"}! 👋
                    </Typography>
                    <Typography variant="body1" color="textSecondary" sx={{ mb: 3, maxWidth: 600 }}>
                        Welcome to your AI Hackathon Builder. Orchestrate Requirements, Architecture, Roadmaps, and Judge Evaluations for your next hackathon project using local LLM agents.
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={2}>
                        <Button
                            variant="contained"
                            startIcon={<Plus size={18} />}
                            onClick={() => navigate("/hackathons", { state: { openCreate: true } })}
                            sx={{
                                borderRadius: 2.5,
                                fontWeight: 700,
                                px: 3,
                                py: 1.2,
                                boxShadow: "0 4px 20px rgba(170, 59, 255, 0.25)",
                            }}
                        >
                            New Hackathon
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<BrainCircuit size={18} />}
                            onClick={() => navigate("/workspace")}
                            sx={{
                                borderRadius: 2.5,
                                fontWeight: 750,
                                px: 3,
                                py: 1.2,
                            }}
                        >
                            Open AI Workspace
                        </Button>
                    </Box>
                </Box>
                <Box
                    sx={{
                        position: "absolute",
                        top: -80,
                        right: -80,
                        width: 250,
                        height: 250,
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(170, 59, 255, 0.2) 0%, rgba(170, 59, 255, 0) 70%)",
                        filter: "blur(20px)",
                        pointerEvents: "none",
                    }}
                />
            </Card>

            {/* Statistics Row */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={4}>
                    {loading ? (
                        <Skeleton variant="rounded" height={140} sx={{ borderRadius: 4 }} />
                    ) : (
                        <ScoreCard
                            title="Total Hackathons"
                            value={stats.totalHackathons}
                            icon={Trophy}
                            color="#aa3bff"
                            description="Active events registered"
                        />
                    )}
                </Grid>
                <Grid item xs={12} sm={4}>
                    {loading ? (
                        <Skeleton variant="rounded" height={140} sx={{ borderRadius: 4 }} />
                    ) : (
                        <ScoreCard
                            title="AI Analyses"
                            value={stats.totalAnalyses}
                            icon={BrainCircuit}
                            color="#00f0ff"
                            description="Total generations in history"
                        />
                    )}
                </Grid>
                <Grid item xs={12} sm={4}>
                    {loading ? (
                        <Skeleton variant="rounded" height={140} sx={{ borderRadius: 4 }} />
                    ) : (
                        <ScoreCard
                            title="Total Projects"
                            value={stats.totalProjects}
                            icon={FolderGit}
                            color="#34a853"
                            description="Distinct project ideas evaluated"
                        />
                    )}
                </Grid>
            </Grid>

            {/* Recent activity grids */}
            <Grid container spacing={4}>
                {/* Recent Hackathons */}
                <Grid item xs={12} md={6}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 4,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%",
                        }}
                    >
                        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Recent Hackathons
                            </Typography>
                            <Button
                                size="small"
                                onClick={() => navigate("/hackathons")}
                                endIcon={<ArrowRight size={14} />}
                                sx={{ textTransform: "none", fontWeight: 600 }}
                            >
                                View All
                            </Button>
                        </Box>

                        {loading ? (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                                {[...Array(3)].map((_, i) => (
                                    <Skeleton key={i} variant="rounded" height={60} sx={{ borderRadius: 2 }} />
                                ))}
                            </Box>
                        ) : recentHackathons.length === 0 ? (
                            <Box textAlign="center" py={4}>
                                <Typography variant="body2" color="textSecondary">
                                    No hackathons created yet.
                                </Typography>
                            </Box>
                        ) : (
                            <TableContainer>
                                <Table size="small">
                                    <TableBody>
                                        {recentHackathons.map((h) => (
                                            <TableRow key={h.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                                                <TableCell component="th" scope="row" sx={{ py: 1.5, pl: 0 }}>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 650 }}>
                                                        {h.name}
                                                    </Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        Max team size: {h.team_size}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right" sx={{ pr: 0 }}>
                                                    <Chip
                                                        label={h.duration}
                                                        size="small"
                                                        sx={{ fontWeight: 600, borderRadius: 1.5 }}
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </Paper>
                </Grid>

                {/* Recent AI Workspace Generations */}
                <Grid item xs={12} md={6}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 4,
                            border: "1px solid",
                            borderColor: "divider",
                            height: "100%",
                        }}
                    >
                        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                            <Typography variant="h6" sx={{ fontWeight: 700 }}>
                                Recent AI Analyses
                            </Typography>
                            <Button
                                size="small"
                                onClick={() => navigate("/history")}
                                endIcon={<ArrowRight size={14} />}
                                sx={{ textTransform: "none", fontWeight: 600 }}
                            >
                                View All
                            </Button>
                        </Box>

                        {loading ? (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                                {[...Array(3)].map((_, i) => (
                                    <Skeleton key={i} variant="rounded" height={60} sx={{ borderRadius: 2 }} />
                                ))}
                            </Box>
                        ) : recentAnalyses.length === 0 ? (
                            <Box textAlign="center" py={4}>
                                <Typography variant="body2" color="textSecondary">
                                    No analyses run yet. Use the AI Workspace to start generating!
                                </Typography>
                            </Box>
                        ) : (
                            <TableContainer>
                                <Table size="small">
                                    <TableBody>
                                        {recentAnalyses.map((a) => (
                                            <TableRow key={a.id} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                                                <TableCell component="th" scope="row" sx={{ py: 1.5, pl: 0 }}>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 650 }}>
                                                        {a.agent_name}
                                                    </Typography>
                                                    <Typography
                                                        variant="caption"
                                                        color="textSecondary"
                                                        sx={{
                                                            display: "-webkit-box",
                                                            WebkitLineClamp: 1,
                                                            WebkitBoxOrient: "vertical",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                        }}
                                                    >
                                                        Prompt: {a.prompt}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right" sx={{ pr: 0 }}>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {new Date(a.created_at).toLocaleDateString(undefined, {
                                                            month: "short",
                                                            day: "numeric",
                                                        })}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
}

export default Dashboard;