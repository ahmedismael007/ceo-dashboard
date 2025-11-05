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
      title: "الاسم",
      formatter: "localized",
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="accounting/cost-centers"
      columns={columns}
      title="مراكز التكلفة"
    />
  );
};

export default page;
