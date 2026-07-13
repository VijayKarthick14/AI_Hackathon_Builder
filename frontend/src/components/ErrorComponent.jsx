import { Alert, AlertTitle, Button, Box } from "@mui/material";
import { RefreshCw } from "lucide-react";

function ErrorComponent({ message = "Something went wrong. Please try again.", onRetry }) {
    return (
        <Box sx={{ my: 3, width: "100%" }}>
            <Alert
                severity="error"
                sx={{
                    borderRadius: 3,
                    alignItems: "center",
                    "& .MuiAlert-message": {
                        width: "100%",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 2,
                    },
                }}
            >
                <Box>
                    <AlertTitle sx={{ fontWeight: 700 }}>Error Encountered</AlertTitle>
                    {message}
                </Box>
                {onRetry && (
                    <Button
                        color="inherit"
                        size="small"
                        variant="outlined"
                        onClick={onRetry}
                        startIcon={<RefreshCw size={14} />}
                        sx={{
                            textTransform: "none",
                            borderRadius: 2,
                            fontWeight: 600,
                        }}
                    >
                        Retry
                    </Button>
                )}
            </Alert>
        </Box>
    );
}

export default ErrorComponent;
