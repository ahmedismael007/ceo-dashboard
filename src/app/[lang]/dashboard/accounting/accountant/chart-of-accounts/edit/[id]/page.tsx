import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import AccountForm from "../../forms/AccountForm";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title="تعديل الحساب">
      <AccountForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
