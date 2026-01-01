"use client";

import React, { useState } from "react";
import { Snackbar, Alert, Button, Box, Avatar } from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import axios from "axios";
import api from "@/lib/api/api";

type Props = {
  dict: any;
};

export default function CompanyLogoForm({ dict }: Props) {
  const [image, setImage] = useState<string | undefined>(undefined);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  const handleClose = () => setSnackbar({ ...snackbar, open: false });

  const removeImage = async () => {
    if (!image) {
      return;
    } else {
      try {
        await api.post("tenants/delete-logo");
        setImage(undefined);
      } catch (err: any) {
        setSnackbar({
          open: true,
          message: err?.response?.data?.message || "Upload failed!",
          severity: "error",
        });
        return;
      }
    }
  };

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await api.post("tenants/upload-logo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const newImage = res.data?.data?.logo;

      setImage(newImage);
    } catch (error: any) {
      setSnackbar({
        open: true,
        message: error?.response?.data?.message || "Upload failed!",
        severity: "error",
      });
    }
  };

  React.useEffect(() => {
    const tenantID =
      typeof window !== "undefined" && localStorage?.getItem("tenant_id");
    api

      .get(`tenants/${tenantID}`)
      .then((res) => setImage(res.data?.data.logo))
      .catch((err) => {
        setSnackbar({
          open: true,
          message: err?.response?.data?.message || "Unexpected Error!",
          severity: "error",
        });
      });
  });

  return (
    <>
      <Box>
        <Avatar
          sx={{ width: 80, height: 80, borderRadius: 1 }}
          src={image}
          alt="Company Logo"
        >
          <BusinessIcon sx={{ fontSize: 50 }} />
        </Avatar>

        <Button
          color={image ? "error" : "primary"}
          component="label"
          onClick={removeImage}
        >
          {image ? dict.attributes.remove_logo : dict.attributes.upload_logo}
          {!image && (
            <input
              hidden
              type="file"
              accept="image/*"
              onChange={handleUpload}
            />
          )}
        </Button>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={snackbar.severity}
          variant="standard"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
