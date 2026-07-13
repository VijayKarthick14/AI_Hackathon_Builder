import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Grid, Typography, Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Slider, InputAdornment, Skeleton, Paper } from "@mui/material";
import { Plus, Search, Trophy, Users } from "lucide-react";
import toast from "react-hot-toast";
import { getHackathons, createHackathon, updateHackathon, deleteHackathon } from "../services/hackathonService";
import { getAnalyses } from "../services/analysisService";
import HackathonCard from "../components/HackathonCard";
import ConfirmationDialog from "../components/ConfirmationDialog";
import EmptyState from "../components/EmptyState";
import ErrorComponent from "../components/ErrorComponent";

const INITIAL_FORM = {
    name: "",
    duration: "",
    description: "",
    problem_statement: "",
    team_size: 4,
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

function Hackathons() {
    const location = useLocation();
    const [hackathons, setHackathons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter states
    const [search, setSearch] = useState("");
    const [maxTeamSize, setMaxTeamSize] = useState(10);

    // Dialog state
    const [openDialog, setOpenDialog] = useState(false);
    const [editingHackathon, setEditingHackathon] = useState(null);
    const [form, setForm] = useState(INITIAL_FORM);
    const [dialogLoading, setDialogLoading] = useState(false);

    // Delete confirmation state
    const [deleteId, setDeleteId] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    // Handler declarations
    const handleOpenCreate = () => {
        setEditingHackathon(null);
        setForm(INITIAL_FORM);
        setOpenDialog(true);
    };

    const handleOpenEdit = (hackathon) => {
        setEditingHackathon(hackathon);
        setForm({
            name: hackathon.name || "",
            duration: hackathon.duration || "",
            description: hackathon.description || "",
            problem_statement: hackathon.problem_statement || "",
            team_size: hackathon.team_size || 4,
        });
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        if (!dialogLoading) {
            setOpenDialog(false);
        }
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: name === "team_size" ? parseInt(value) || 1 : value,
        });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!form.name.trim() || !form.duration.trim() || !form.description.trim()) {
            toast.error("Name, Duration, and Description are required");
            return;
        }

        setDialogLoading(true);
        try {
            if (editingHackathon) {
                const updated = await updateHackathon(editingHackathon.id, form);
                setHackathons((prev) => prev.map((h) => (h.id === editingHackathon.id ? updated : h)));
                toast.success("Hackathon updated successfully!");
            } else {
                const created = await createHackathon(form);
                setHackathons((prev) => [created, ...prev]);
                toast.success("Hackathon created successfully!");
            }
            setOpenDialog(false);
        } catch (err) {
            console.error(err);
            toast.error("Failed to save hackathon");
        } finally {
            setDialogLoading(false);
        }
    };

    const handleOpenDelete = (id) => {
        setDeleteId(id);
    };

    const handleConfirmDelete = async () => {
        if (!deleteId) return;
        setDeleteLoading(true);
        try {
            await deleteHackathon(deleteId);
            setHackathons((prev) => prev.filter((h) => h.id !== deleteId));
            toast.success("Hackathon deleted successfully!");
            setDeleteId(null);
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete hackathon");
        } finally {
            setDeleteLoading(false);
        }
    };

    const loadHackathons = async () => {
        setLoading(true);
        setError(null);
        try {
            const [hackathonsData, analysesData] = await Promise.all([
                getHackathons(),
                getAnalyses(),
            ]);

            const scores = {};
            analysesData
                .filter((a) => a.agent_name === "Evaluation Agent" && a.hackathon_id)
                .forEach((a) => {
                    const score = parseOverallScore(a.output);
                    if (score !== null) {
                        scores[a.hackathon_id] = score;
                    }
                });

            setHackathons(
                hackathonsData.map((h) => ({
                    ...h,
                    score: scores[h.id] ?? null,
                }))
            );
        } catch (err) {
            console.error(err);
            setError("Failed to load hackathons. Make sure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const [hackathonsData, analysesData] = await Promise.all([
                    getHackathons(),
                    getAnalyses(),
                ]);

                if (!active) return;

                const scores = {};
                analysesData
                    .filter((a) => a.agent_name === "Evaluation Agent" && a.hackathon_id)
                    .forEach((a) => {
                        const score = parseOverallScore(a.output);
                        if (score !== null) {
                            scores[a.hackathon_id] = score;
                        }
                    });

                setHackathons(
                    hackathonsData.map((h) => ({
                        ...h,
                        score: scores[h.id] ?? null,
                    }))
                );
            } catch (err) {
                console.error("Error loading hackathons in effect:", err);
                if (active) {
                    setError("Failed to load hackathons. Make sure backend is running.");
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

    // Check if redirect state asks to open create dialog (deferred to prevent render sync warnings)
    useEffect(() => {
        if (location.state?.openCreate) {
            const timer = setTimeout(() => {
                handleOpenCreate();
            }, 0);
            window.history.replaceState({}, document.title);
            return () => clearTimeout(timer);
        }
    }, [location]);

    // Filter hackathons
    const filteredHackathons = hackathons.filter((h) => {
        const matchesSearch =
            h.name.toLowerCase().includes(search.toLowerCase()) ||
            h.description.toLowerCase().includes(search.toLowerCase()) ||
            (h.problem_statement && h.problem_statement.toLowerCase().includes(search.toLowerCase()));
        const matchesTeamSize = h.team_size <= maxTeamSize;
        return matchesSearch && matchesTeamSize;
    });

    if (error) {
        return <ErrorComponent message={error} onRetry={loadHackathons} />;
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            {/* Header section */}
            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 850, mb: 1, letterSpacing: -0.5 }}>
                        Hackathons
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                        Manage events, target problem statements, and view team configuration.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={handleOpenCreate}
                    sx={{
                        borderRadius: 2.5,
                        fontWeight: 700,
                        py: 1.2,
                        px: 3,
                        boxShadow: "0 4px 20px rgba(170, 59, 255, 0.2)",
                    }}
                >
                    Create Hackathon
                </Button>
            </Box>

            {/* Filters Row */}
            <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 4, border: "1px solid", borderColor: "divider" }}>
                <Grid container spacing={3} alignItems="center">
                    <Grid item xs={12} sm={6} md={8}>
                        <TextField
                            fullWidth
                            placeholder="Search by name, description, or problem statement..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={18} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 3,
                                },
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={4}>
                        <Box sx={{ px: 2 }}>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600, display: "flex", gap: 1, alignItems: "center", mb: 1 }}>
                                <Users size={14} /> Max Team Size: {maxTeamSize}
                            </Typography>
                            <Slider
                                value={maxTeamSize}
                                onChange={(_, val) => setMaxTeamSize(val)}
                                step={1}
                                min={1}
                                max={20}
                                valueLabelDisplay="auto"
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Paper>

            {/* Content grid */}
            {loading ? (
                <Grid container spacing={3} justifyContent="center">
                    {[...Array(6)].map((_, i) => (
                        <Grid item xs={12} sm={6} md={4} key={i}>
                            <Skeleton variant="rounded" height={220} sx={{ borderRadius: 4 }} />
                        </Grid>
                    ))}
                </Grid>
            ) : filteredHackathons.length === 0 ? (
                <EmptyState
                    title={search ? "No matches found" : "No hackathons yet"}
                    description={search ? "Try adjusting your search query or team size filters." : "Create your first hackathon to get started with analysis workspace."}
                    icon={Trophy}
                    actionText={search ? "Clear Filters" : "Create Hackathon"}
                    onAction={
                        search
                            ? () => {
                                  setSearch("");
                                  setMaxTeamSize(20);
                              }
                            : handleOpenCreate
                    }
                />
            ) : (
                <Grid container spacing={3} justifyContent="center">
                    {filteredHackathons.map((h) => (
                        <Grid item xs={12} sm={6} md={4} key={h.id}>
                            <HackathonCard hackathon={h} onEdit={handleOpenEdit} onDelete={handleOpenDelete} />
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Dialog Form for Create / Edit */}
            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="sm"
                sx={{
                    "& .MuiPaper-root": {
                        borderRadius: 4,
                        p: 2,
                    },
                }}
            >
                <DialogTitle sx={{ fontWeight: 800 }}>
                    {editingHackathon ? "Edit Hackathon Details" : "Create New Hackathon"}
                </DialogTitle>
                <Box component="form" onSubmit={handleFormSubmit} noValidate>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
                        <TextField
                            fullWidth
                            label="Hackathon Name"
                            name="name"
                            value={form.name}
                            onChange={handleFormChange}
                            required
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            label="Duration (e.g. 48 Hours, 2 Days)"
                            name="duration"
                            value={form.duration}
                            onChange={handleFormChange}
                            required
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            label="Description / Pitch"
                            name="description"
                            value={form.description}
                            onChange={handleFormChange}
                            required
                            multiline
                            rows={3}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            label="Problem Statement (AI Evaluation Target)"
                            name="problem_statement"
                            value={form.problem_statement}
                            onChange={handleFormChange}
                            multiline
                            rows={3}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                        <TextField
                            fullWidth
                            type="number"
                            label="Max Team Size Allowed"
                            name="team_size"
                            value={form.team_size}
                            onChange={handleFormChange}
                            required
                            inputProps={{ min: 1 }}
                            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
                        />
                    </DialogContent>
                    <DialogActions sx={{ px: 3, pt: 2 }}>
                        <Button onClick={handleCloseDialog} disabled={dialogLoading} sx={{ borderRadius: 2 }}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={dialogLoading}
                            sx={{ borderRadius: 2, fontWeight: 700, px: 3 }}
                        >
                            {dialogLoading ? "Saving..." : editingHackathon ? "Save Changes" : "Create"}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>

            {/* Confirmation dialog for delete */}
            <ConfirmationDialog
                open={deleteId !== null}
                title="Delete Hackathon?"
                message="Are you sure you want to delete this hackathon? This will permanently remove all data associated with it. This action cannot be undone."
                onConfirm={handleConfirmDelete}
                onClose={() => setDeleteId(null)}
                loading={deleteLoading}
            />
        </Box>
    );
}

export default Hackathons;