import { Box, Typography, Button } from "@mui/material";
import { Inbox } from "lucide-react";

function EmptyState({
    title = "No records found",
    description = "There are no entries to display at the moment.",
    icon: Icon = Inbox,
    actionText,
    onAction,
}) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                p: 6,
                borderRadius: 4,
                border: "2px dashed",
                borderColor: "divider",
                backgroundColor: "background.paper",
                my: 2,
            }}
        >
            <Box
                sx={{
                    p: 2,
                    borderRadius: "50%",
                    backgroundColor: "action.hover",
                    color: "text.secondary",
                    mb: 2,
                    display: "inline-flex",
                }}
            >
                <Icon size={40} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                {title}
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3, maxWidth: 350, mx: "auto", lineHeight: 1.5 }}>
                {description}
            </Typography>
            {actionText && onAction && (
                <Button
                    variant="contained"
                    onClick={onAction}
                    sx={{
                        borderRadius: 2.5,
                        textTransform: "none",
                        fontWeight: 600,
                        px: 3,
                    }}
                >
                    {actionText}
                </Button>
            )}
        </Box>
    );
}

export default EmptyState;
