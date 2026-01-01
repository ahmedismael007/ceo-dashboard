import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import BuffetForm from "../forms/BuffetForm";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <FormPage title={dict.buffet.add_buffet}>
      <BuffetForm dict={dict} lang={lang}></BuffetForm>
    </FormPage>
  );
};

export default page;
