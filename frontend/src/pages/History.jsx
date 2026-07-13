import { useEffect, useState } from "react";
import { Grid, Typography, Box, Paper, TextField, MenuItem, Card, CardContent, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Tooltip, Chip, Skeleton, useTheme, InputAdornment } from "@mui/material";
import { Search, BrainCircuit, Calendar, Trash2, Eye, Download, Copy, Award } from "lucide-react";
import toast from "react-hot-toast";
import { getAnalyses, deleteAnalysis } from "../services/analysisService";
import { getHackathons } from "../services/hackathonService";
import MarkdownViewer from "../components/MarkdownViewer";
import ConfirmationDialog from "../components/ConfirmationDialog";
import EmptyState from "../components/EmptyState";
import ErrorComponent from "../components/ErrorComponent";

// Helper to compile and print markdown content to PDF via dynamic tab rendering
const printMarkdownAsPdf = (title, markdown) => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <html>
            <head>
                <title>${title}</title>
                <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter:400,600,700&display=swap">
                <style>
                    body {
                        font-family: 'Inter', sans-serif;
                        line-height: 1.6;
                        color: #333;
                        padding: 40px;
                        max-width: 800px;
                        margin: 0 auto;
                    }
                    pre {
                        background: #f4f5f7;
                        padding: 15px;
                        border-radius: 8px;
                        overflow-x: auto;
                        font-family: monospace;
                        font-size: 0.9em;
                        border: 1px solid #e1e4e8;
                    }
                    code {
                        font-family: monospace;
                        background: #f4f5f7;
                        padding: 2px 5px;
                        border-radius: 3px;
                    }
                    h1 { font-size: 2.2em; border-bottom: 2px solid #aa3bff; padding-bottom: 10px; margin-bottom: 20px; }
                    h2 { font-size: 1.6em; margin-top: 30px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
                    h3 { font-size: 1.2em; margin-top: 20px; }
                    p { margin-bottom: 1.2em; }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin: 25px 0;
                    }
                    th, td {
                        border: 1px solid #dfe2e5;
                        padding: 10px 14px;
                        text-align: left;
                    }
                    th { background: #f6f8fa; font-weight: 600; }
                    ul, ol { padding-left: 20px; margin-bottom: 1.5em; }
                    li { margin-bottom: 0.5em; }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                <div id="content">Loading contents...</div>
                <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
                <script>
                    const rawMarkdown = \`${markdown.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`;
                    document.getElementById('content').innerHTML = marked.parse(rawMarkdown);
                    window.onload = function() {
                        setTimeout(() => {
                            window.print();
                            window.close();
                        }, 500);
                    };
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
};

const parseOverallScore = (output) => {
    if (!output) return null;
    const match = output.match(/Overall Score[\s\S]*?(\d{1,3})/i);
    if (match) {
        const val = parseInt(match[1]);
        if (val >= 0 && val <= 100) return val;
    }
    return null;
};

function History() {
    const theme = useTheme();

    const [analyses, setAnalyses] = useState([]);
    const [hackathons, setHackathons] = useState([]);
    const [hackathonMap, setHackathonMap] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filters state
    const [search, setSearch] = useState("");
    const [filterAgent, setFilterAgent] = useState("");
    const [filterHackathon, setFilterHackathon] = useState("");

    // Details Modal state
    const [selectedAnalysis, setSelectedAnalysis] = useState(null);
    const [openViewDialog, setOpenViewDialog] = useState(false);

    // Delete Confirmation dialog state
    const [deleteId, setDeleteId] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const loadHistoryData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [analysesData, hackathonsData] = await Promise.all([
                getAnalyses(),
                getHackathons(),
            ]);

            setAnalyses(analysesData);
            setHackathons(hackathonsData);

            const mapping = {};
            hackathonsData.forEach((h) => {
                mapping[h.id] = h.name;
            });
            setHackathonMap(mapping);
        } catch (err) {
            console.error(err);
            setError("Failed to load history list. Check backend connectivity.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const [analysesData, hackathonsData] = await Promise.all([
                    getAnalyses(),
                    getHackathons(),
                ]);

                if (!active) return;
                setAnalyses(analysesData);
                setHackathons(hackathonsData);

                const mapping = {};
                hackathonsData.forEach((h) => {
                    mapping[h.id] = h.name;
                });
                setHackathonMap(mapping);
            } catch (err) {
                console.error("Error loading history in effect:", err);
                if (active) {
                    setError("Failed to load history list. Check backend connectivity.");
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

    const handleOpenView = (analysis) => {
        setSelectedAnalysis(analysis);
        setOpenViewDialog(true);
    };

    const handleCloseView = () => {
        setOpenViewDialog(false);
        setSelectedAnalysis(null);
    };

    const handleOpenDelete = (id) => {
        setDeleteId(id);
    };

    const handleConfirmDelete = async () => {
        if (!deleteId) return;
        setDeleteLoading(true);
        try {
            await deleteAnalysis(deleteId);
            setAnalyses((prev) => prev.filter((a) => a.id !== deleteId));
            toast.success("History item deleted successfully!");
            setDeleteId(null);
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete analysis item");
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        toast.success("Markdown copied to clipboard!");
    };

    // Filter list logic
    const filteredAnalyses = analyses.filter((a) => {
        const matchesSearch =
            a.prompt.toLowerCase().includes(search.toLowerCase()) ||
            a.agent_name.toLowerCase().includes(search.toLowerCase()) ||
            a.output.toLowerCase().includes(search.toLowerCase());
        const matchesAgent = filterAgent === "" || a.agent_name === filterAgent;
        const matchesHackathon =
            filterHackathon === "" ||
            (filterHackathon === "independent" && !a.hackathon_id) ||
            a.hackathon_id === parseInt(filterHackathon);

        return matchesSearch && matchesAgent && matchesHackathon;
    });

    // Unique agent names for dropdown list
    const agentNames = Array.from(new Set(analyses.map((a) => a.agent_name)));

    if (error) {
        return <ErrorComponent message={error} onRetry={loadHistoryData} />;
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            {/* Header section */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, letterSpacing: -0.5 }}>
                    History
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Browse past AI generation outputs, print report summaries, or resume work.
                </Typography>
            </Box>

            {/* Filters panel */}
            <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 4, border: "1px solid", borderColor: "divider" }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={6}>
                        <TextField
                            fullWidth
                            placeholder="Search prompts or output content..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={18} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <TextField
                            select
                            fullWidth
                            label="Filter by Agent"
                            value={filterAgent}
                            onChange={(e) => setFilterAgent(e.target.value)}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        >
                            <MenuItem value="">All Agents</MenuItem>
                            {agentNames.map((name) => (
                                <MenuItem key={name} value={name}>
                                    {name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    <Grid item xs={12} sm={3} md={3}>
                        <TextField
                            select
                            fullWidth
                            label="Filter by Hackathon"
                            value={filterHackathon}
                            onChange={(e) => setFilterHackathon(e.target.value)}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        >
                            <MenuItem value="">All Hackathons</MenuItem>
                            <MenuItem value="independent">Independent (None)</MenuItem>
                            {hackathons.map((h) => (
                                <MenuItem key={h.id} value={h.id.toString()}>
                                    {h.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                </Grid>
            </Paper>

            {/* List Content */}
            {loading ? (
                <Grid container spacing={3} justifyContent="center">
                    {[...Array(6)].map((_, i) => (
                        <Grid item xs={12} sm={6} key={i}>
                            <Skeleton variant="rounded" height={180} sx={{ borderRadius: 4 }} />
                        </Grid>
                    ))}
                </Grid>
            ) : filteredAnalyses.length === 0 ? (
                <EmptyState
                    title="No history logs found"
                    description={
                        search || filterAgent || filterHackathon
                            ? "Try refining your search queries or category dropdown selections."
                            : "Launch an AI Agent from the Workspace page to save reports."
                    }
                    icon={BrainCircuit}
                    actionText={search || filterAgent || filterHackathon ? "Reset Filters" : undefined}
                    onAction={
                        search || filterAgent || filterHackathon
                            ? () => {
                                  setSearch("");
                                  setFilterAgent("");
                                  setFilterHackathon("");
                              }
                            : undefined
                    }
                />
            ) : (
                <Grid container spacing={3} justifyContent="center">
                    {filteredAnalyses.map((a) => (
                        <Grid item xs={12} sm={6} key={a.id}>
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
                                        <Box>
                                            <Chip
                                                label={a.agent_name}
                                                size="small"
                                                color="primary"
                                                sx={{ fontWeight: 700, borderRadius: 1.5, mb: 1 }}
                                            />
                                            {a.hackathon_id ? (
                                                <Chip
                                                    label={hackathonMap[a.hackathon_id] || "Associated Hackathon"}
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{ fontWeight: 600, borderRadius: 1.5, mb: 1, ml: 1 }}
                                                />
                                            ) : (
                                                <Chip
                                                    label="Independent Project"
                                                    size="small"
                                                    variant="outlined"
                                                    sx={{ fontWeight: 600, borderRadius: 1.5, mb: 1, ml: 1 }}
                                                />
                                            )}
                                            {parseOverallScore(a.output) !== null && (
                                                <Chip
                                                    icon={<Award size={12} />}
                                                    label={`Score: ${parseOverallScore(a.output)}/100`}
                                                    size="small"
                                                    color="success"
                                                    sx={{ fontWeight: 700, borderRadius: 1.5, mb: 1, ml: 1, "& .MuiChip-icon": { color: "inherit" } }}
                                                />
                                            )}
                                        </Box>
                                        <IconButton size="small" onClick={() => handleOpenDelete(a.id)} color="error" sx={{ mt: -0.5 }}>
                                            <Trash2 size={16} />
                                        </IconButton>
                                    </Box>

                                    <Typography
                                        variant="subtitle1"
                                        sx={{
                                            fontWeight: 700,
                                            mb: 1.5,
                                            display: "-webkit-box",
                                            WebkitLineClamp: 1,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        Idea: {a.prompt}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="textSecondary"
                                        sx={{
                                            mb: 3,
                                            flexGrow: 1,
                                            display: "-webkit-box",
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            lineHeight: 1.5,
                                        }}
                                    >
                                        {a.output.length > 300 ? a.output.substring(0, 300) + "..." : a.output}
                                    </Typography>

                                    <Box display="flex" justifyContent="space-between" alignItems="center">
                                        <Typography variant="caption" color="textSecondary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                            <Calendar size={12} />
                                            {new Date(a.created_at).toLocaleDateString(undefined, {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </Typography>
                                        <Box display="flex" gap={1}>
                                            <Tooltip title="View Report">
                                                <IconButton size="small" onClick={() => handleOpenView(a)} color="primary">
                                                    <Eye size={18} />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Download PDF">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => printMarkdownAsPdf(`${a.agent_name} Output`, a.output)}
                                                    color="primary"
                                                >
                                                    <Download size={18} />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* View Full Report Dialog */}
            <Dialog
                open={openViewDialog}
                onClose={handleCloseView}
                fullWidth
                maxWidth="md"
                sx={{
                    "& .MuiPaper-root": {
                        borderRadius: 4,
                        p: 2,
                    },
                }}
            >
                {selectedAnalysis && (
                    <>
                        <DialogTitle sx={{ fontWeight: 800, pb: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Box>
                                <Typography variant="h6" component="span" sx={{ fontWeight: 800 }}>
                                    {selectedAnalysis.agent_name} Output
                                </Typography>
                                <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500, mt: 0.5 }}>
                                    Idea: {selectedAnalysis.prompt}
                                </Typography>
                            </Box>
                            <Box display="flex" gap={1}>
                                <Tooltip title="Copy to Clipboard">
                                    <IconButton onClick={() => handleCopy(selectedAnalysis.output)}>
                                        <Copy size={18} />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Print Report">
                                    <IconButton onClick={() => printMarkdownAsPdf(`${selectedAnalysis.agent_name} Report`, selectedAnalysis.output)}>
                                        <Download size={18} />
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        </DialogTitle>
                        <DialogContent dividers sx={{ pt: 2 }}>
                            {/* Score and Winning Probability display */}
                            {parseOverallScore(selectedAnalysis.output) !== null && (
                                <Box display="flex" gap={1.5} sx={{ mb: 3 }}>
                                    <Chip
                                        icon={<Award size={14} />}
                                        label={`Overall Score: ${parseOverallScore(selectedAnalysis.output)}/100`}
                                        color="primary"
                                        sx={{ fontWeight: 700, borderRadius: 2 }}
                                    />
                                    {(() => {
                                        const match = selectedAnalysis.output.match(/Winning Probability[\s\S]*?(\d{1,3})%/i);
                                        if (match) {
                                            return (
                                                <Chip
                                                    label={`Winning Probability: ${match[1]}%`}
                                                    color="secondary"
                                                    sx={{ fontWeight: 700, borderRadius: 2, color: "#fff" }}
                                                />
                                            );
                                        }
                                        return null;
                                    })()}
                                </Box>
                            )}
                            <MarkdownViewer content={selectedAnalysis.output} />
                        </DialogContent>
                        <DialogActions sx={{ px: 3, pt: 1 }}>
                            <Button onClick={handleCloseView} variant="contained" sx={{ borderRadius: 2, px: 3 }}>
                                Close
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* Confirmation dialog for delete */}
            <ConfirmationDialog
                open={deleteId !== null}
                title="Delete History Log?"
                message="Are you sure you want to delete this agent evaluation log? It will be permanently removed from your history database."
                onConfirm={handleConfirmDelete}
                onClose={() => setDeleteId(null)}
                loading={deleteLoading}
            />
        </Box>
    );
}

export default History;