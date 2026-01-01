import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import ServiceForm from "../../forms/ServiceForm";
const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <FormPage title={dict.products.add_category}>
      <ServiceForm dict={dict} lang={lang}></ServiceForm>
    </FormPage>
  );
};

export default page;
