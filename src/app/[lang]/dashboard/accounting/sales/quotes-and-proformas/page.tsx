"use client";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";
import { useLocale } from "@/context/LocaleContext";
import { GridColDef } from "@mui/x-data-grid";
import React from "react";

const page = () => {
  const { dict, lang } = useLocale();

  const columns: GridColDef[] = [
    {
      field: "status",
      headerName: dict.attributes.status,
    },
    {
      field: "quote_number",
      headerName: dict.attributes.quote_number,
    },
    {
      field: "customer_id",
      headerName: dict.attributes.customer_id,
    },
    {
      field: "line_items",
      headerName: dict.attributes.line_items,
    },
    {
      field: "currency",
      headerName: dict.attributes.currency,
    },
    {
      field: "exchange_rate",
      headerName: dict.attributes.exchange_rate,
    },
    {
      field: "date",
      headerName: dict.attributes.date,
    },
    {
      field: "due_date",
      headerName: dict.attributes.due_date,
    },
    {
      field: "purchase_order",
      headerName: dict.attributes.purchase_order,
    },
    {
      field: "reference",
      headerName: dict.attributes.reference,
    },
    {
      field: "project_id",
      headerName: dict.attributes.project,
    },
    {
      field: "warehouse_id",
      headerName: dict.attributes.warehouse,
    },
    {
      field: "notes",
      headerName: dict.attributes.notes,
    },
  ];

  return (
    <SpreadSheet
      dict={dict}
      lang={lang}
      fetchUrl="accounting/quotes-and-proformas"
      columns={columns}
      title={dict.sidebar.quotes}
    />
  );
};

export default page;
