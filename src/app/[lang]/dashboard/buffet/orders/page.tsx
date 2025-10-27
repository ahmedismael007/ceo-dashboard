import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import { Column } from "@/types/table";
import React from "react";
import { Box } from "@mui/system";
import Table from "@/components/Table";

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
      key: "id المستخدم",
      title: "id المستخدم",
    },
    {
      key: "order_number",
      title: "رقم الطلب",
    },
    {
      key: "المﻻحظة",
      title: "المﻻحظة",
    },
    {
      key: "tax_rate",
      title: "العدد ",
      formatter: "percent",
    },
    {
      key: "description",
      title: "الحالة",
    },
    {
      key: "description",
      title: "وقت الإنشاء",
    },
    {
      key: "description",
      title: "وقت التحديث",
    },
    {
      key: "actions",
      title: "إجراءات",
      formatter: "actions",
    },
  ];
  return (
    <div>
      <Box>
        <Table
          dict={dict}
          columns={columns}
          lang={lang}
          path="buffet/buffet-orders"
          title="Orders"
        />
      </Box>
    </div>
  );
};

export default page;
