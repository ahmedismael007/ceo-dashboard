import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import CatServiceForm from "../forms/CatServiceForm";
const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <CreatePageLayout title={dict.products.add_category}>
      <CatServiceForm dict={dict} lang={lang}></CatServiceForm>
    </CreatePageLayout>
  );
};

export default page;
