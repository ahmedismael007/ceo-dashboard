"use client";
import React from "react";
import { useLocale } from "@/context/LocaleContext";
import { GridColDef } from "@mui/x-data-grid";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";

const page = () => {
  const { dict, lang } = useLocale();

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: dict.attributes.name,
      valueGetter: (value) => value?.[lang],
      flex: 1,
    },
  ];

  return (
    <SpreadSheet
      dict={dict}
      lang={lang}
      columns={columns}
      fetchUrl="accounting/cost-centers"
      title={dict.sidebar.cost_centers}
    />
  );
};

export default page;
