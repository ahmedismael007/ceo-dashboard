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
    { key: "account_id", title: dict.attributes.account ?? "Account" },
    { key: "currency", title: dict.attributes.currency ?? "Currency" },
    { key: "amount_paid", title: dict.attributes.amount_paid ?? "Amount Paid" },
    {
      key: "exchange_rate",
      title: dict.attributes.exchange_rate ?? "Exchange Rate",
    },
    {
      key: "amount_paid_dc",
      title: dict.attributes.amount_paid_dc ?? "Amount (Default Currency)",
    },
    { key: "date", title: dict.attributes.date ?? "Date" },
    { key: "description", title: dict.attributes.description ?? "Description" },
    { key: "reference", title: dict.attributes.reference ?? "Reference" },
    { key: "branch_id", title: dict.attributes.branch ?? "Branch" },
    { key: "project_id", title: dict.attributes.project ?? "Project" },
    {
      key: "cost_center_id",
      title: dict.attributes.cost_center ?? "Cost Center",
    },
    {
      key: "adjustment_amount",
      title: dict.attributes.adjustment_amount ?? "Adjustment Amount",
    },
    {
      key: "adjustment_account",
      title: dict.attributes.adjustment_account ?? "Adjustment Account",
    },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/payroll-payments"
        title={dict.sidebar.payroll_payments}
        columns={columns}
      />
    </div>
  );
};

export default page;
