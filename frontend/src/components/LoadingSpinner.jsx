import { Backdrop, CircularProgress, Typography, Box } from "@mui/material";

function LoadingSpinner({ open, message = "Processing your request..." }) {
    return (
        <Backdrop
            sx={{
                color: "#fff",
                zIndex: (theme) => theme.zIndex.drawer + 1000,
                backdropFilter: "blur(6px)",
                background: "rgba(15, 18, 36, 0.6)",
                display: "flex",
                flexDirection: "column",
                gap: 2,
            }}
            open={open}
        >
            <CircularProgress color="primary" size={60} thickness={4} />
            <Box textAlign="center">
                <Typography variant="h6" component="div" sx={{ fontWeight: 600, letterSpacing: 0.5 }}>
                    {message}
                </Typography>
                <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.6)", mt: 0.5 }}>
                    Our AI Agents are working on the content...
                </Typography>
            </Box>
        </Backdrop>
    );
}

export default LoadingSpinner;
