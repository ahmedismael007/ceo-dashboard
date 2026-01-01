import { Button } from "@mui/material";
import React from "react";
import { SubmitButtonProps } from "../types";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import { Box } from "@mui/system";

export default function SubmitButton({ title, loading }: SubmitButtonProps) {
  return (
    <Box display={"flex"} justifyContent={"end"} pt={5}>
      <Button
        variant="contained"
        type="submit"
        loading={loading}
        loadingPosition="start"
        startIcon={<BookmarkBorderOutlinedIcon />}
      >
        {title}
      </Button>
    </Box>
  );
}
