import FormPage from "@/components/common/FormPage";
import ManualJournalForm from "@/components/forms/common/ManualJournalForm";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <FormPage title={dict.pages.edit_manual_journal}>
      <ManualJournalForm dict={dict} lang={lang} mode="edit" />
    </FormPage>
  );
};

export default page;
