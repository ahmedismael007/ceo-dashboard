import CreatePageLayout from "@/components/CreatePageLayout";
import React from "react";
import AccountForm from "../forms/AccountForm";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title="إضافة حساب إلى شجرة الحسابات">
      <AccountForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
