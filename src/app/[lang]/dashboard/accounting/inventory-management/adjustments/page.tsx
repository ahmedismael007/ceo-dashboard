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
    { key: "status", title: dict.attributes.status ?? "Status" },
    { key: "reference", title: dict.attributes.reference ?? "Reference" },
    { key: "date", title: dict.attributes.date ?? "Date" },
    { key: "warehouse_id", title: dict.attributes.warehouse ?? "Warehouse" },
    { key: "item_id", title: dict.attributes.item ?? "Item" },
    {
      key: "line_item_description",
      title: dict.attributes.line_item_description ?? "Description",
    },
    { key: "qty", title: dict.attributes.qty ?? "Quantity" },
    {
      key: "inventory_value",
      title: dict.attributes.inventory_value ?? "Inventory Value",
    },
    { key: "account_id", title: dict.attributes.account ?? "Account" },
    {
      key: "total_adjustment_amount",
      title: dict.attributes.total_adjustment_amount ?? "Total Adjustment",
    },
    {
      key: "adjustment_id",
      title: dict.attributes.adjustment_id ?? "Adjustment ID",
    },
  ];
  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/inventory-adjustments"
        title={dict.accounting.adjustments}
        columns={columns}
      />
    </div>
  );
};

export default page;
