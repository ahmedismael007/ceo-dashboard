import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import WarehousesForm from "../forms/WarehousesForm";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <CreatePageLayout title="اضافة مستودع ">
      <WarehousesForm dict={dict} lang={lang}></WarehousesForm>
    </CreatePageLayout>
  );
};

export default page;
