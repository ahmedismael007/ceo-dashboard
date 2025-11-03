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
      key: "quote_number",
      title: dict.attributes.quote_number,
    },
    {
      key: "customer_id",
      title: dict.attributes.customer_id,
    },
    {
      key: "line_items",
      title: dict.attributes.line_items,
    },
    {
      key: "currency",
      title: dict.attributes.currency,
    },
    {
      key: "exchange_rate",
      title: dict.attributes.exchange_rate,
    },
    {
      key: "date",
      title: dict.attributes.date,
    },
    {
      key: "due_date",
      title: dict.attributes.due_date,
    },
    {
      key: "purchase_order",
      title: dict.attributes.purchase_order,
    },
    {
      key: "reference",
      title: dict.attributes.reference,
    },
    {
      key: "project_id",
      title: dict.attributes.project,
    },
    {
      key: "warehouse_id",
      title: dict.attributes.warehouse,
    },
    {
      key: "notes",
      title: dict.attributes.notes,
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="accounting/quotes-and-proformas"
      columns={columns}
      title={dict.sidebar.quotes}
    />
  );
};

export default page;
