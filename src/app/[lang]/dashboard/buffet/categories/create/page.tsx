import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import CatForms from "../forms/CatForms";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <FormPage title={dict.buffet.add_buffet_category}>
      <CatForms dict={dict} lang={lang}></CatForms>
    </FormPage>
  );
};

export default page;
