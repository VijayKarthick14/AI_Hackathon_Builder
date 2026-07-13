import ReactMarkdown from "react-markdown";
import { Box, Typography, Paper, IconButton, Tooltip } from "@mui/material";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

const CodeBlock = ({ className, children, ...props }) => {
    const [copied, setCopied] = useState(false);
    const codeString = String(children).replace(/\n$/, "");
    const isBlock = className || codeString.includes("\n");

    const handleCopy = () => {
        navigator.clipboard.writeText(codeString);
        setCopied(true);
        toast.success("Code copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    if (isBlock) {
        return (
            <Box sx={{ position: "relative", my: 2 }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 2.5,
                        backgroundColor: "action.hover",
                        overflowX: "auto",
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 2,
                    }}
                >
                    <Box sx={{ position: "absolute", top: 8, right: 8 }}>
                        <Tooltip title="Copy Code">
                            <IconButton
                                size="small"
                                onClick={handleCopy}
                                sx={{
                                    backgroundColor: "background.paper",
                                    "&:hover": { backgroundColor: "action.selected" },
                                    boxShadow: 1,
                                    border: "1px solid",
                                    borderColor: "divider"
                                }}
                            >
                                {copied ? (
                                    <Check size={16} style={{ color: "green" }} />
                                ) : (
                                    <Copy size={16} />
                                )}
                            </IconButton>
                        </Tooltip>
                    </Box>
                    <pre style={{ margin: 0, overflowX: "auto", fontFamily: "'Fira Code', 'Courier New', monospace" }}>
                        <code className={className} {...props}>
                            {children}
                        </code>
                    </pre>
                </Paper>
            </Box>
        );
    }

    return (
        <Box
            component="code"
            sx={{
                px: 1,
                py: 0.2,
                backgroundColor: "action.selected",
                fontFamily: "'Fira Code', 'Courier New', monospace",
                fontSize: "0.875rem",
                borderRadius: 1,
                color: "primary.main",
                fontWeight: 600,
            }}
            {...props}
        >
            {children}
        </Box>
    );
};

const customComponents = {
    h1: ({ children }) => (
        <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mt: 3, mb: 1.5, color: "text.primary" }}>
            {children}
        </Typography>
    ),
    h2: ({ children }) => (
        <Typography variant="h6" component="h2" sx={{ fontWeight: 600, mt: 2.5, mb: 1, color: "text.primary" }}>
            {children}
        </Typography>
    ),
    h3: ({ children }) => (
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600, mt: 2, mb: 0.5, color: "text.primary" }}>
            {children}
        </Typography>
    ),
    p: ({ children }) => (
        <Typography variant="body1" sx={{ mb: 1.5, lineHeight: 1.7, color: "text.secondary" }}>
            {children}
        </Typography>
    ),
    li: ({ children }) => (
        <Box component="li" sx={{ mb: 0.5, color: "text.secondary", fontSize: "1rem", lineHeight: 1.6 }}>
            {children}
        </Box>
    ),
    ul: ({ children }) => (
        <Box component="ul" sx={{ pl: 3, mb: 2 }}>
            {children}
        </Box>
    ),
    ol: ({ children }) => (
        <Box component="ol" sx={{ pl: 3, mb: 2 }}>
            {children}
        </Box>
    ),
    table: ({ children }) => (
        <Paper variant="outlined" sx={{ overflowX: "auto", mb: 3, mt: 2 }}>
            <Box component="table" sx={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
                {children}
            </Box>
        </Paper>
    ),
    thead: ({ children }) => <Box component="thead" sx={{ backgroundColor: "action.hover" }}>{children}</Box>,
    tbody: ({ children }) => <Box component="tbody">{children}</Box>,
    tr: ({ children }) => <Box component="tr" sx={{ borderBottom: "1px solid", borderColor: "divider" }}>{children}</Box>,
    th: ({ children }) => (
        <Box component="th" sx={{ p: 1.5, textAlign: "left", fontWeight: 600, color: "text.primary" }}>
            {children}
        </Box>
    ),
    td: ({ children }) => (
        <Box component="td" sx={{ p: 1.5, color: "text.secondary" }}>
            {children}
        </Box>
    ),
    code: CodeBlock
};

function MarkdownViewer({ content }) {
    if (!content) {
        return (
            <Typography color="textSecondary" sx={{ fontStyle: "italic" }}>
                No content generated yet.
            </Typography>
        );
    }

    return (
        <Box sx={{ textAlign: "left", p: 1 }}>
            <ReactMarkdown components={customComponents}>{content}</ReactMarkdown>
        </Box>
    );
}

export default MarkdownViewer;
