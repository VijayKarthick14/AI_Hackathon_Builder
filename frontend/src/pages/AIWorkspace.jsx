import { useEffect, useState } from "react";
import { Typography, Box, TextField, Button, Grid, MenuItem, Accordion, AccordionSummary, AccordionDetails, useTheme, Card, CardContent, Chip } from "@mui/material";
import { ChevronDown, Copy, Download, BrainCircuit, Award, FileText, Layout } from "lucide-react";
import toast from "react-hot-toast";
import { getHackathons } from "../services/hackathonService";
import { generateRequirements, generateArchitecture, generatePlanning, generateJudgeReport } from "../services/aiService";
import MarkdownViewer from "../components/MarkdownViewer";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorComponent from "../components/ErrorComponent";
import AgentCard from "../components/AgentCard";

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

function AIWorkspace() {
    const theme = useTheme();

    const [hackathons, setHackathons] = useState([]);
    const [selectedHackathon, setSelectedHackathon] = useState("");
    const [projectIdea, setProjectIdea] = useState("");
    const [loadingHackathons, setLoadingHackathons] = useState(true);
    const [error, setError] = useState(null);

    // AI Outputs state
    const [outputs, setOutputs] = useState({
        requirements: "",
        architecture: "",
        planning: "",
        judge: "",
    });

    // Loading states per agent
    const [generating, setGenerating] = useState({
        requirements: false,
        architecture: false,
        planning: false,
        judge: false,
    });

    // Accordion expand/collapse control
    const [expanded, setExpanded] = useState({
        requirements: false,
        architecture: false,
        planning: false,
        judge: false,
    });

    const loadHackathons = async () => {
        setLoadingHackathons(true);
        setError(null);
        try {
            const data = await getHackathons();
            setHackathons(data);
        } catch (err) {
            console.error(err);
            setError("Failed to load hackathons. Make sure the backend is active.");
        } finally {
            setLoadingHackathons(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const data = await getHackathons();
                if (active) {
                    setHackathons(data);
                }
            } catch (err) {
                console.error("Error loading hackathons in effect:", err);
                if (active) {
                    setError("Failed to load hackathons. Make sure the backend is active.");
                }
            } finally {
                if (active) {
                    setLoadingHackathons(false);
                }
            }
        };

        load();
        return () => {
            active = false;
        };
    }, []);

    const handleAccordionToggle = (panel) => (_, isExpanded) => {
        setExpanded({
            ...expanded,
            [panel]: isExpanded,
        });
    };

    const triggerAgent = async (agentKey, apiCall, name) => {
        if (!projectIdea.trim()) {
            toast.error("Please enter your project idea description first!");
            return;
        }

        setGenerating((prev) => ({ ...prev, [agentKey]: true }));
        try {
            const hackathonId = selectedHackathon || null;
            const res = await apiCall(projectIdea, hackathonId);
            
            setOutputs((prev) => ({ ...prev, [agentKey]: res.response }));
            toast.success(`${name} generation complete! Saved to History.`);
            
            setExpanded((prev) => ({ ...prev, [agentKey]: true }));
        } catch (err) {
            console.error(err);
            toast.error(`Agent failed: ${err.response?.data?.detail || "LLM execution error"}`);
        } finally {
            setGenerating((prev) => ({ ...prev, [agentKey]: false }));
        }
    };

    const handleCopy = (text) => {
        if (!text) return;
        navigator.clipboard.writeText(text);
        toast.success("Markdown copied to clipboard!");
    };

    const isSpinnerOpen = Object.values(generating).some((v) => v);
    const getSpinnerMessage = () => {
        if (generating.requirements) return "Analyzing requirements with Requirements Agent...";
        if (generating.architecture) return "Generating specs with Architecture Agent...";
        if (generating.planning) return "Compiling roadmap with Planning Agent...";
        if (generating.judge) return "Scoring innovation & feasibility with Judge Agent...";
        return "Thinking...";
    };

    if (error) {
        return <ErrorComponent message={error} onRetry={loadHackathons} />;
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            <LoadingSpinner open={isSpinnerOpen} message={getSpinnerMessage()} />

            {/* Header section */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, letterSpacing: -0.5 }}>
                    AI Workspace
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Generate requirements, architecture, timelines, and evaluations for your project idea.
                </Typography>
            </Box>

            {/* Configuration Card */}
            <Card variant="outlined" sx={{ p: 1, mb: 4, borderRadius: 4, borderColor: "divider" }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6} md={4}>
                            <TextField
                                select
                                fullWidth
                                label="Associated Hackathon (Optional)"
                                value={selectedHackathon}
                                onChange={(e) => setSelectedHackathon(e.target.value)}
                                disabled={loadingHackathons}
                                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                            >
                                <MenuItem value="">
                                    <em>None (Independent Project)</em>
                                </MenuItem>
                                {hackathons.map((h) => (
                                    <MenuItem key={h.id} value={h.id}>
                                        {h.name}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                    </Grid>

                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Describe your Project Idea or Pitch"
                        placeholder="Explain what you want to build in detail. E.g., 'An AI-powered recipe planner that scans ingredients from your fridge using vision models and plans weekly meals within a budget.'"
                        value={projectIdea}
                        onChange={(e) => setProjectIdea(e.target.value)}
                        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3.5 } }}
                    />
                </CardContent>
            </Card>

            {/* Center-aligned Agent Grid */}
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: "left" }}>
                Select AI Agent to Execute:
            </Typography>
            <Grid container spacing={3} justifyContent="center" sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <AgentCard
                        name="Requirement Agent"
                        description="Understand project idea, generate problem statements, modules, features, and timeline."
                        icon={FileText}
                        onClick={() => triggerAgent("requirements", generateRequirements, "Requirement Agent")}
                        loading={generating.requirements}
                        hasOutput={!!outputs.requirements}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <AgentCard
                        name="Architecture Agent"
                        description="Design overall frontend, backend, database models, APIs, and folder layouts."
                        icon={Layout}
                        onClick={() => triggerAgent("architecture", generateArchitecture, "Architecture Agent")}
                        loading={generating.architecture}
                        hasOutput={!!outputs.architecture}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <AgentCard
                        name="Planning Agent"
                        description="Formulate roadmaps, sprint planning, team roles, milestones, and README outline."
                        icon={BrainCircuit}
                        onClick={() => triggerAgent("planning", generatePlanning, "Planning Agent")}
                        loading={generating.planning}
                        hasOutput={!!outputs.planning}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <AgentCard
                        name="Judge Agent"
                        description="Evaluate project innovation score, feasibility, scalability, andWinning potential."
                        icon={Award}
                        onClick={() => triggerAgent("judge", generateJudgeReport, "Judge Agent")}
                        loading={generating.judge}
                        hasOutput={!!outputs.judge}
                    />
                </Grid>
            </Grid>

            {/* Collapsible Outputs */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {/* 1. Requirements Panel */}
                <Accordion
                    expanded={expanded.requirements}
                    onChange={handleAccordionToggle("requirements")}
                    disabled={!outputs.requirements}
                    sx={{
                        borderRadius: "16px !important",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "none",
                        "&:before": { display: "none" },
                        overflow: "hidden",
                    }}
                >
                    <AccordionSummary expandIcon={<ChevronDown />}>
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <FileText size={18} color={theme.palette.primary.main} />
                            <Typography sx={{ fontWeight: 700 }}>Project Requirements</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ borderTop: "1px solid", borderColor: "divider", p: 3 }}>
                        <Box display="flex" justifyContent="flex-end" gap={1} sx={{ mb: 2 }}>
                            <Button
                                size="small"
                                startIcon={<Copy size={14} />}
                                onClick={() => handleCopy(outputs.requirements)}
                                sx={{ textTransform: "none" }}
                            >
                                Copy
                            </Button>
                            <Button
                                size="small"
                                startIcon={<Download size={14} />}
                                onClick={() => printMarkdownAsPdf("Project Requirements Report", outputs.requirements)}
                                sx={{ textTransform: "none" }}
                            >
                                Download PDF
                            </Button>
                        </Box>
                        <MarkdownViewer content={outputs.requirements} />
                    </AccordionDetails>
                </Accordion>

                {/* 2. Architecture Panel */}
                <Accordion
                    expanded={expanded.architecture}
                    onChange={handleAccordionToggle("architecture")}
                    disabled={!outputs.architecture}
                    sx={{
                        borderRadius: "16px !important",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "none",
                        "&:before": { display: "none" },
                        overflow: "hidden",
                    }}
                >
                    <AccordionSummary expandIcon={<ChevronDown />}>
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <Layout size={18} color={theme.palette.primary.main} />
                            <Typography sx={{ fontWeight: 700 }}>Architecture Specifications</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ borderTop: "1px solid", borderColor: "divider", p: 3 }}>
                        <Box display="flex" justifyContent="flex-end" gap={1} sx={{ mb: 2 }}>
                            <Button
                                size="small"
                                startIcon={<Copy size={14} />}
                                onClick={() => handleCopy(outputs.architecture)}
                                sx={{ textTransform: "none" }}
                            >
                                Copy
                            </Button>
                            <Button
                                size="small"
                                startIcon={<Download size={14} />}
                                onClick={() => printMarkdownAsPdf("System Architecture Report", outputs.architecture)}
                                sx={{ textTransform: "none" }}
                            >
                                Download PDF
                            </Button>
                        </Box>
                        <MarkdownViewer content={outputs.architecture} />
                    </AccordionDetails>
                </Accordion>

                {/* 3. Planning Panel */}
                <Accordion
                    expanded={expanded.planning}
                    onChange={handleAccordionToggle("planning")}
                    disabled={!outputs.planning}
                    sx={{
                        borderRadius: "16px !important",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "none",
                        "&:before": { display: "none" },
                        overflow: "hidden",
                    }}
                >
                    <AccordionSummary expandIcon={<ChevronDown />}>
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <BrainCircuit size={18} color={theme.palette.primary.main} />
                            <Typography sx={{ fontWeight: 700 }}>Roadmap & Sprints Planning</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ borderTop: "1px solid", borderColor: "divider", p: 3 }}>
                        <Box display="flex" justifyContent="flex-end" gap={1} sx={{ mb: 2 }}>
                            <Button
                                size="small"
                                startIcon={<Copy size={14} />}
                                onClick={() => handleCopy(outputs.planning)}
                                sx={{ textTransform: "none" }}
                            >
                                Copy
                            </Button>
                            <Button
                                size="small"
                                startIcon={<Download size={14} />}
                                onClick={() => printMarkdownAsPdf("Development Plan & Roadmap", outputs.planning)}
                                sx={{ textTransform: "none" }}
                            >
                                Download PDF
                            </Button>
                        </Box>
                        <MarkdownViewer content={outputs.planning} />
                    </AccordionDetails>
                </Accordion>

                {/* 4. Judge Report Panel */}
                <Accordion
                    expanded={expanded.judge}
                    onChange={handleAccordionToggle("judge")}
                    disabled={!outputs.judge}
                    sx={{
                        borderRadius: "16px !important",
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "none",
                        "&:before": { display: "none" },
                        overflow: "hidden",
                    }}
                >
                    <AccordionSummary expandIcon={<ChevronDown />}>
                        <Box display="flex" alignItems="center" gap={1.5}>
                            <Award size={18} color={theme.palette.primary.main} />
                            <Typography sx={{ fontWeight: 700 }}>Judge Evaluation Report</Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{ borderTop: "1px solid", borderColor: "divider", p: 3 }}>
                        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} sx={{ mb: 3 }}>
                            {/* Score and Winning Probability display */}
                            <Box display="flex" gap={1.5} flexWrap="wrap">
                                {parseOverallScore(outputs.judge) !== null && (
                                    <Chip
                                        icon={<Award size={14} />}
                                        label={`Overall Score: ${parseOverallScore(outputs.judge)}/100`}
                                        color="primary"
                                        sx={{ fontWeight: 700, borderRadius: 2 }}
                                    />
                                )}
                                {(() => {
                                    const match = outputs.judge.match(/Winning Probability[\s\S]*?(\d{1,3})%/i);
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

                            <Box display="flex" gap={1}>
                                <Button
                                    size="small"
                                    startIcon={<Copy size={14} />}
                                    onClick={() => handleCopy(outputs.judge)}
                                    sx={{ textTransform: "none" }}
                                >
                                    Copy
                                </Button>
                                <Button
                                    size="small"
                                    startIcon={<Download size={14} />}
                                    onClick={() => printMarkdownAsPdf("Judge Evaluation Report", outputs.judge)}
                                    sx={{ textTransform: "none" }}
                                >
                                    Download PDF
                                </Button>
                            </Box>
                        </Box>
                        <MarkdownViewer content={outputs.judge} />
                    </AccordionDetails>
                </Accordion>
            </Box>
        </Box>
    );
}

export default AIWorkspace;