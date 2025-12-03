import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/table";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  const columns: Column[] = [
    {
      key: "status",
      title: dict.attributes.status,
    },
    {
      key: "asset_number",
      title: dict.attributes.asset_number,
    },
    {
      key: "name",
      title: dict.attributes.name,
    },
    {
      key: "purchase_date",
      title: dict.attributes.purchase_date,
    },
    {
      key: "purchase_cost",
      title: dict.attributes.purchase_cost,
    },
    {
      key: "salvage_value",
      title: dict.attributes.salvage_value,
    },
    {
      key: "life_in_months",
      title: dict.attributes.life_in_months,
    },
    {
      key: "depreciation_start_month",
      title: dict.attributes.depreciation_start_month,
    },
    {
      key: "current_book_value",
      title: dict.attributes.current_book_value,
    },
    {
      key: "depreciated_until",
      title: dict.attributes.depreciated_until,
    },
    {
      key: "fixed_asset_account",
      title: dict.attributes.fixed_asset_account,
    },
    {
      key: "depreciation_account",
      title: dict.attributes.depreciation_account,
    },
    {
      key: "accumulated_depreciation_account",
      title: dict.attributes.accumulated_depreciation_account,
    },
    {
      key: "cost_center_id",
      title: dict.attributes.cost_center_id,
    },
    {
      key: "project_id",
      title: dict.attributes.project_id,
    },
  ];
  return (
    <div>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/fixed-assets"
        columns={columns}
        title={dict.sidebar.fixed_assets}
      />
    </div>
  );
};

export default page;
