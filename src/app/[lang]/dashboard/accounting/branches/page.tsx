import React from "react";
import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/table";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    {
      key: "name",
      title: dict.attributes.name,
      formatter: "localized",
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="accounting/branches"
      columns={columns}
      title={dict.sidebar.branches}
    />
  );
};

export default page;
