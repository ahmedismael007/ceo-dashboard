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
    { key: "fullname", title: dict.attributes.fullname ?? "Full Name" },
    { key: "email", title: dict.attributes.email ?? "Email" },
    { key: "user_id", title: dict.attributes.user ?? "User" },
    { key: "country", title: dict.attributes.country ?? "Country" },
  ];

  return (
    <div>
      <Table
        dict={dict}
        lang="lang"
        path="accounting/employees"
        title={dict.sidebar.employees}
        columns={columns}
      />
    </div>
  );
};

export default page;
