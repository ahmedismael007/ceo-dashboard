import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import TableViews from "../components/TableViews";
const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title={dict.products.table_views}>
      <TableViews dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
