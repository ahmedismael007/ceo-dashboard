import Table from "@/components/table/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import { Column } from "@/types/spreadsheet";
import React from "react";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    { key: "sku", title: dict.attributes.sku },
    { key: "name", title: dict.attributes.name ?? "Name" },
    { key: "description", title: dict.attributes.description ?? "Description" },

    { key: "unit_cost", title: dict.attributes.unit_cost ?? "Unit Cost" },
    { key: "unit_price", title: dict.attributes.unit_price ?? "Unit Price" },

    {
      key: "expense_account",
      title: dict.attributes.expense_account ?? "Expense Account",
    },
    {
      key: "revenue_account",
      title: dict.attributes.revenue_account ?? "Revenue Account",
    },

    {
      key: "purchase_tax_rate",
      title: dict.attributes.purchase_tax_rate ?? "Purchase Tax Rate",
    },
    {
      key: "revenue_tax_rate",
      title: dict.attributes.revenue_tax_rate ?? "Revenue Tax Rate",
    },

    { key: "quantity", title: dict.attributes.quantity ?? "Quantity" },
    {
      key: "avg_unit_cost",
      title: dict.attributes.avg_unit_cost ?? "Average Unit Cost",
    },
    {
      key: "inventory_value",
      title: dict.attributes.inventory_value ?? "Inventory Value",
    },

    {
      key: "measurement_unit",
      title: dict.attributes.measurement_unit ?? "Measurement Unit",
    },
    { key: "warehouse_id", title: dict.attributes.warehouse ?? "Warehouse" },

    {
      key: "cost_center_id",
      title: dict.attributes.cost_center ?? "Cost Center",
    },
    { key: "project_id", title: dict.attributes.project ?? "Project" },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/items"
        title={dict.sidebar.items}
        columns={columns}
      />
    </div>
  );
};

export default page;
