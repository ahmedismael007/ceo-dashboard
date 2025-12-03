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
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="accounting/projects"
      columns={columns}
      title={dict.sidebar.projects}
    />
  );
};

export default page;
