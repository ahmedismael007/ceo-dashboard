import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import { Box } from "@mui/system";
import Table from "@/components/table/Table";
import { Column } from "@/types/table";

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
      key: "user_id",
      title: dict.attributes.username,
    },
    {
      key: "order_number",
      title: dict.buffet.order_number,
    },
    {
      key: "notes",
      title: dict.buffet.buffet_order_note,
    },
    {
      key: "total",
      title: dict.buffet.total,
    },

    {
      key: "status",
      title: dict.buffet.buffet_status_product,
      formatter: "boolean",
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
          title={dict.buffet.buffet_orders}
        />
      </Box>
    </div>
  );
};

export default page;
