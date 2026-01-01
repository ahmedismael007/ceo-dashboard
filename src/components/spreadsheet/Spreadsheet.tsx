"use client";
import React from "react";
import api from "@/lib/api/api";
import { SpreadSheetProps } from "@/types/spreadsheet";
import { Alert, Button, Snackbar, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { DataGrid, GridRowsProp, GridColDef } from "@mui/x-data-grid";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// Icons
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { AxiosError } from "axios";
import { destroy, useIndex } from "@/lib/api/apiService";
import { GridRowSelectionModel } from "@mui/x-data-grid";
import SnackbarAlert from "../common/Snackbar";
import { arSD } from "@mui/x-data-grid/locales";
import EmptyRows from "./EmptyRows";
import { SnackbarProps } from "@/types/globals";

export default function SpreadSheet(props: SpreadSheetProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    res,
    data: rows,
    isLoading,
    error,
    mutate,
  } = useIndex(props.fetchUrl);

  const [rowSelectionModel, setRowSelectionModel] =
    React.useState<GridRowSelectionModel>({
      type: "include",
      ids: new Set(),
    });

  const [snackbar, setSnackbar] = React.useState<SnackbarProps | null>({
    open: false,
    message: "",
    severity: "success",
  });

  const handleEdit = () => {
    const rowID = Array.from(rowSelectionModel.ids)[0];
    router.push(`${pathname}/edit/${rowID}`);
  };

  const handleDelete = () => {
    const rows = Array.from(rowSelectionModel.ids);
    setSnackbar(null);

    destroy(props.fetchUrl, rows)
      .then((res: any) => {
        mutate();
        setSnackbar({
          open: true,
          message: res.message,
          severity: "success",
        });
      })
      .catch((error: AxiosError<any>) => {
        setSnackbar({
          open: true,
          message: error?.response?.data?.message,
          severity: "error",
        });
      })
      .finally(() => {
        setRowSelectionModel({ type: "include", ids: new Set() });
      });
  };

  React.useEffect(() => {}, []);

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {props.title}
      </Typography>
      <Box className="flex justify-end gap-5 mb-5">
        <Button
          color="error"
          startIcon={<DeleteIcon />}
          disabled={rowSelectionModel.ids.size === 0}
          onClick={handleDelete}
        >
          {props.dict.buttons.delete}
        </Button>

        <Button
          startIcon={<EditIcon />}
          disabled={rowSelectionModel.ids.size !== 1}
          onClick={handleEdit}
          sx={{ color: "primary.main" }}
        >
          {props.dict.buttons.edit}
        </Button>

        <Button sx={{ color: "primary.main" }} startIcon={<FileUploadIcon />}>
          {props.dict.buttons.import_excel}
        </Button>

        <Button sx={{ color: "primary.main" }} startIcon={<FileDownloadIcon />}>
          {props.dict.buttons.export_excel}
        </Button>

        <Link href={`${pathname}/create`}>
          <Button variant="contained" startIcon={<AddIcon />}>
            {props.dict.buttons.create}
          </Button>
        </Link>
      </Box>

      <Box sx={{ height: rows.length == 0 ? 500 : "auto" }}>
        <DataGrid
          columns={props.columns}
          rows={rows as GridRowsProp}
          loading={isLoading}
          checkboxSelection
          onRowSelectionModelChange={(newRowSelectionModel) => {
            setRowSelectionModel(newRowSelectionModel);
          }}
          rowSelectionModel={rowSelectionModel}
          localeText={
            props.lang === "ar"
              ? arSD.components.MuiDataGrid.defaultProps.localeText
              : undefined
          }
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? "even-row" : "odd-row"
          }
          sx={{
            "& .even-row": {
              bgcolor: "background.default",
            },
            "& .odd-row": {
              bgcolor: "background.paper",
            },
          }}
          slotProps={{
            loadingOverlay: {
              variant: "skeleton",
              noRowsVariant: "skeleton",
            },
          }}
          slots={{
            noRowsOverlay: EmptyRows,
          }}
        />
      </Box>

      {snackbar && (
        <Snackbar
          autoHideDuration={5000}
          open={snackbar.open}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar({ ...snackbar, open: false })}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      )}
    </Box>
  );
}
