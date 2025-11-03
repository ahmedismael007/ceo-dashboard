import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import { Column } from "@/types/spreadsheet";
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
      tasks: undefined,
    },
    {
      key: "user_id",
      title: dict.attributes.username,
      tasks: undefined,
    },
    {
      key: "order_number",
      title: dict.buffet.order_number,
      tasks: undefined,
    },
    {
      key: "notes",
      title: dict.buffet.buffet_order_note,
      tasks: undefined,
    },
    {
      key: "total",
      title: dict.buffet.total,
      tasks: undefined,
    },

    {
      key: "status",
      title: dict.buffet.buffet_status_product,
      tasks: undefined,
    },
  ];

  return (
    <div>
      <Box>
        <Table
          dict={dict}
          columns={columns}
          lang={lang}
          path="/buffet-orders"
          title={dict.buffet.buffet_orders}
        />
      </Box>
    </div>
  );
};

export default page;
