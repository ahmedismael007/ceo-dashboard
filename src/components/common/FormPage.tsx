"use client";
import { Box, IconButton, Typography } from "@mui/material";
import CreateIcon from "@mui/icons-material/Create";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter } from "next/navigation";
import { blueGrey } from "@mui/material/colors";

export default function FormPage({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const router = useRouter();
  return (
    <Box
      sx={(theme) => ({
        bgcolor: theme.palette.background.paper,
        border: theme.palette.mode === "light" ? `1px solid` : "none",
        borderColor: theme.palette.mode === "light" ? "divider" : "",
      })}
      className="rounded overflow-hidden"
    >
      <Box
        sx={{
          bgcolor: "secondary.main",
          color: "text.secondary",
        }}
        display={"flex"}
        justifyContent={"space-between"}
        className="px-5 py-3"
      >
        <Box display={"flex"} alignItems={"center"} gap={3}>
          <CreateIcon />
          <Typography variant="h6">{title}</Typography>
        </Box>
        <Box
          onClick={() => router.back()}
          sx={{
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
          }}
          aria-label="Go back"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") router.back();
          }}
        >
          <IconButton sx={{ color: "text.secondary" }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Box>
      <Box className="py-10 px-5">{children}</Box>
    </Box>
  );
}
