import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/spreadsheet";
import { Box } from "@mui/system";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  const columns: Column[] = [
    {
      key: "id",
      title: "ID",
    },
    {
      key: "name",
      title: "الاسم (عربي)",
      formatter: "localized",
    },
    {
      key: "name",
      title: "Name (EN)",
      formatter: "localized",
    },
    {
      key: "tax_type",
      title: "نوع الضريبة",
    },
    {
      key: "tax_rate",
      title: "النسبة",
      formatter: "percent",
    },
    {
      key: "description",
      title: "الوصف",
    },
  ];

  return (
    <Box>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/tax-rates"
        columns={columns}
        title="الضرائب"
      />
    </Box>
  );
};

export default page;
