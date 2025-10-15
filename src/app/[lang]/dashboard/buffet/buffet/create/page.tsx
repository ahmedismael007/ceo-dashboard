import CreatePageLayout from "@/components/CreatePageLayout";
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
    <CreatePageLayout title={dict.buffet.add_buffet}>
      <BuffetForm dict={dict} lang={lang}></BuffetForm>
    </CreatePageLayout>
  );
};

export default page;
