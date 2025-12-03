import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/table";
import { Box } from "@mui/system";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    {
      key: "name",
      title: dict.attributes.name,
      formatter: "localized",
    },
    {
      key: "name",
      title: dict.attributes.name_in_english,
      formatter: "localized",
    },
    {
      key: "tax_type",
      title: dict.attributes.tax_type,
    },
    {
      key: "tax_rate",
      title: dict.attributes.tax_rate,
      formatter: "percent",
    },
    {
      key: "description",
      title: dict.attributes.description,
    },
  ];

  return (
    <Box>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/tax-rates"
        columns={columns}
        title={dict.sidebar.taxes_rate}
      />
    </Box>
  );
};

export default page;
