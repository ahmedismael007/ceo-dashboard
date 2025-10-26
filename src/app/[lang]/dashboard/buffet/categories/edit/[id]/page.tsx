import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import CatForms from "../../forms/CatForms";
const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title="تعديل فئة">
      <CatForms dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
