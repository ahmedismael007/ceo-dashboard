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
      key: "name",
      title: "الاسم",
      formatter: "localized",
    },
  ];
  return (
    <div>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/quotes-and-proformas"
        columns={columns}
        title={dict.sidebar.quotes}
      />
    </div>
  );
};

export default page;
