import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, CircularProgress } from "@mui/material";

function ConfirmationDialog({
    open,
    title = "Are you sure?",
    message = "This action cannot be undone.",
    onConfirm,
    onClose,
    confirmText = "Confirm",
    cancelText = "Cancel",
    loading = false,
}) {
    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            sx={{
                "& .MuiPaper-root": {
                    borderRadius: 4,
                    p: 1.5,
                    maxWidth: 440,
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText sx={{ color: "text.secondary", fontSize: "0.95rem" }}>
                    {message}
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600, color: "text.secondary" }}
                >
                    {cancelText}
                </Button>
                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    variant="contained"
                    color="error"
                    startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        "&:hover": { boxShadow: "none" },
                    }}
                >
                    {loading ? "Processing..." : confirmText}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ConfirmationDialog;
