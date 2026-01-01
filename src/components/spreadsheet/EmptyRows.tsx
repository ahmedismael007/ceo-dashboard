"use client";
import { Box } from "@mui/system";
import React from "react";
import ContentPasteSearchTwoToneIcon from "@mui/icons-material/ContentPasteSearchTwoTone";
import { useLocale } from "@/context/LocaleContext";
import { Typography } from "@mui/material";

export default function EmptyRows() {
  const { dict, lang } = useLocale();
  return (
    <Box
      sx={{ height: "100%" }}
      display={"flex"}
      flexDirection={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      gap={2}
    >
      <ContentPasteSearchTwoToneIcon sx={{ fontSize: 120 }} />
      <Typography variant="h5">{dict.messages.no_data}</Typography>
    </Box>
  );
}
