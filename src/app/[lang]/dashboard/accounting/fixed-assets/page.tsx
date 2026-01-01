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
      field: "asset_number",
      headerName: dict.attributes.asset_number,
    },
    {
      field: "name",
      headerName: dict.attributes.name,
    },
    {
      field: "purchase_date",
      headerName: dict.attributes.purchase_date,
    },
    {
      field: "purchase_cost",
      headerName: dict.attributes.purchase_cost,
    },
    {
      field: "salvage_value",
      headerName: dict.attributes.salvage_value,
    },
    {
      field: "life_in_months",
      headerName: dict.attributes.life_in_months,
    },
    {
      field: "depreciation_start_month",
      headerName: dict.attributes.depreciation_start_month,
    },
    {
      field: "current_book_value",
      headerName: dict.attributes.current_book_value,
    },
    {
      field: "depreciated_until",
      headerName: dict.attributes.depreciated_until,
    },
    {
      field: "fixed_asset_account",
      headerName: dict.attributes.fixed_asset_account,
    },
    {
      field: "depreciation_account",
      headerName: dict.attributes.depreciation_account,
    },
    {
      field: "accumulated_depreciation_account",
      headerName: dict.attributes.accumulated_depreciation_account,
    },
    {
      field: "cost_center_id",
      headerName: dict.attributes.cost_center_id,
    },
    {
      field: "project_id",
      headerName: dict.attributes.project_id,
    },
  ];
  return (
    <div>
      <SpreadSheet
        dict={dict}
        lang={lang}
        fetchUrl="accounting/fixed-assets"
        columns={columns}
        title={dict.sidebar.fixed_assets}
      />
    </div>
  );
};

export default page;
