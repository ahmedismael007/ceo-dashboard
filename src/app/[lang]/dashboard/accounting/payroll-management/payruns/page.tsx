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
    { key: "start_date", title: dict.attributes.start_date ?? "Start Date" },
    { key: "currency", title: dict.attributes.currency ?? "Currency" },
    { key: "description", title: dict.attributes.description ?? "Description" },
    {
      key: "amount_to_pay",
      title: dict.attributes.amount_to_pay ?? "Amount to Pay",
    },
    {
      key: "exchange_rate",
      title: dict.attributes.exchange_rate ?? "Exchange Rate",
    },
    {
      key: "amount_to_pay_dc",
      title: dict.attributes.amount_to_pay_dc ?? "Amount (Default Currency)",
    },
    { key: "payments", title: dict.attributes.payments ?? "Payments" },
    {
      key: "payslip_amount",
      title: dict.attributes.payslip_amount ?? "Payslip Amount",
    },
    { key: "employee_id", title: dict.attributes.employee ?? "Employee" },
    { key: "account_id", title: dict.attributes.account ?? "Account" },
    {
      key: "cost_center_id",
      title: dict.attributes.cost_center ?? "Cost Center",
    },
    { key: "project_id", title: dict.attributes.project ?? "Project" },
    { key: "branch_id", title: dict.attributes.branch ?? "Branch" },
    { key: "status", title: dict.attributes.status ?? "Status" },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/payruns"
        title={dict.sidebar.pay_runs}
        columns={columns}
      />
    </div>
  );
};

export default page;
