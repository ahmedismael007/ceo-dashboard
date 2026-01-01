"use client";
import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { GridColDef } from "@mui/x-data-grid";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";
import JournalsTable from "./components/JournalsTable";

const page = () => {
  const { dict, lang } = useLocale();

  const columns: GridColDef[] = [
    {
      field: "date",
      headerName: dict.attributes.date,
      type: "date",
      valueGetter: (value) => new Date(value),
      flex: 1,
    },
    {
      field: "jorunal_line_items",
      headerName: dict.attributes.journals,
      flex: 1,
      align: "center",

      renderCell: (params) => <JournalsTable data={params.row} />,
    },
    {
      field: "reference",
      headerName: dict.attributes.reference,
      flex: 1,
    },
    {
      field: "notes",
      headerName: dict.attributes.notes,
      flex: 1,
    },
  ];

  return (
    <SpreadSheet
      dict={dict}
      lang={lang}
      columns={columns}
      fetchUrl="accounting/journals"
      title={dict.sidebar.manual_journals}
    />
  );
};

export default page;
