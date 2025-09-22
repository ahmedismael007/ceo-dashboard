"use client";
import React, { useEffect, useState } from "react";
import { Alert, AlertColor } from "@mui/material";
import MuiSnackbar, { SnackbarCloseReason } from "@mui/material/Snackbar";

type Props = {
    message: string;               // message to show
    severity?: AlertColor;         // success | error | warning | info
    duration?: number;             // auto hide duration
};

const SnackbarAlert = ({
    message,
    severity = "info",
    duration = 5000,
}: Props) => {
    const [open, setOpen] = useState(true);

    useEffect(() => {
        setOpen(true); // reopen whenever message changes
    }, [message]);

    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: SnackbarCloseReason
    ) => {
        if (reason === "clickaway") return;

        setOpen(false);
    };

    return (
        <MuiSnackbar
            open={open}
            autoHideDuration={duration}
            onClose={handleClose}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
            <Alert
                severity={severity}
                variant="filled"
                sx={{ width: "100%" }}
                onClose={handleClose}
            >
                {message}
            </Alert>
        </MuiSnackbar>
    );
};

export default SnackbarAlert;
