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
    { key: "employee_id", title: dict.attributes.employee ?? "Employee" },
    { key: "description", title: dict.attributes.description ?? "Description" },
    { key: "account_id", title: dict.attributes.account ?? "Account" },
    { key: "amount", title: dict.attributes.amount ?? "Amount" },
    {
      key: "cost_center_id",
      title: dict.attributes.cost_center ?? "Cost Center",
    },
    { key: "currency", title: dict.attributes.currency ?? "Currency" },
    { key: "project_id", title: dict.attributes.project ?? "Project" },
    { key: "branch_id", title: dict.attributes.branch ?? "Branch" },
    {
      key: "include_in_payrun",
      title: dict.attributes.include_in_payrun ?? "Included in Payrun",
    },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/payrolls"
        title={dict.sidebar.pay_roll}
        columns={columns}
      />
    </div>
  );
};

export default page;
