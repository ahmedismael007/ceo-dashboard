import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import BuffetItemForm from "../forms/BuffetItemForm";
const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <CreatePageLayout title={dict.buffet.buffet_item_add}>
      <BuffetItemForm dict={dict} lang={lang}></BuffetItemForm>
    </CreatePageLayout>
  );
};

export default page;
