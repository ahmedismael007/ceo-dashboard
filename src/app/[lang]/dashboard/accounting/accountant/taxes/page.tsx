"use client";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";
import { useLocale } from "@/context/LocaleContext";
import { Box } from "@mui/system";
import { GridColDef } from "@mui/x-data-grid";
import React from "react";

const page = () => {
  const { dict, lang } = useLocale();
  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: dict.attributes.name,
      valueGetter: (value) => value?.[lang],
      flex: 1,
    },

    {
      field: "tax_type",
      headerName: dict.attributes.tax_type,
      flex: 1,
    },
    {
      field: "tax_rate",
      headerName: dict.attributes.tax_rate,
      valueFormatter: (value) => `${value}%`,
      flex: 1,
    },
    {
      field: "description",
      headerName: dict.attributes.description,
      flex: 1,
    },
  ];

  return (
    <Box>
      <SpreadSheet
        dict={dict}
        lang={lang}
        fetchUrl="accounting/tax-rates"
        columns={columns}
        title={dict.sidebar.taxes_rate}
      />
    </Box>
  );
};

export default page;
