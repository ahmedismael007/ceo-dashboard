import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import { Column } from "@/types/table";
import React from "react";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    {
      key: "id",
      title: "ID",
    },
    {
      key: "name",
      title: dict.attributes.name,
    },
    {
      key: "email",
      title: dict.attributes.email,
    },
    {
      key: "building_number",
      title: dict.accounting.building_number,
    },
    {
      key: "street",
      title: dict.accounting.street,
    },

    {
      key: "district",
      title: dict.accounting.district,
    },
    {
      key: "city",
      title: dict.accounting.show_in_expense_claims,
    },
    {
      key: "postal_code",
      title: dict.accounting.postal_code,
    },
    {
      key: "account_id",
      title: dict.accounting.account_id,
    },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/warehouses"
        title={dict.accounting.warehouses_management}
        columns={columns}
      />
    </div>
  );
};

export default page;
