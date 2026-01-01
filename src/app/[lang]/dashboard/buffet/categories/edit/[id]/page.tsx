import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import CatForms from "../../forms/CatForms";
const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <FormPage title="تعديل فئة">
      <CatForms dict={dict} lang={lang} />
    </FormPage>
  );
};

export default page;
