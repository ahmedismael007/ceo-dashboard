import FormPage from "@/components/common/FormPage";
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
    <FormPage title={dict.products.add_category}>
      <CatServiceForm dict={dict} lang={lang}></CatServiceForm>
    </FormPage>
  );
};

export default page;
