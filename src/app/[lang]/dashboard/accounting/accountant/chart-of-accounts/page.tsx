"use client";
import { Box } from "@mui/material";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";
import { GridColDef } from "@mui/x-data-grid";
import { useLocale } from "@/context/LocaleContext";
import React from "react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

export default function ChartOfAccounts() {
  const { dict, lang } = useLocale();

  const columns: GridColDef[] = [
    {
      field: "account_code",
      headerName: dict.attributes.account_code,
      flex: 1,
    },
    {
      field: "name",
      headerName: dict.attributes.name,
      valueGetter: (value) => value?.[lang],
      flex: 1,
    },
    { field: "activity", headerName: dict.attributes.activity, flex: 1 },
    {
      field: "show_in_expense_claims",
      headerName: dict.attributes.show_in_expense_claims,
      align: "center",

      renderCell: (params) =>
        params.value == true ? (
          <CheckIcon color="success" />
        ) : (
          <CloseIcon color="error" />
        ),
      flex: 1,
    },
    {
      field: "is_payment_enabled",
      headerName: dict.attributes.is_payment_enabled,
      align: "center",
      renderCell: (params) =>
        params.value == true ? (
          <CheckIcon color="success" />
        ) : (
          <CloseIcon color="error" />
        ),
      flex: 1,
    },
  ];

  return (
    <Box>
      <SpreadSheet
        dict={dict}
        lang={lang}
        columns={columns}
        fetchUrl="accounting/chart-of-accounts"
        title={dict.sidebar.accounts_charts}
      />
    </Box>
  );
}
