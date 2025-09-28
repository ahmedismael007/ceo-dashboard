import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import CostCenterForm from "../../forms/CostCenterForm";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title="إضافة مركز تكلفة">
      <CostCenterForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
