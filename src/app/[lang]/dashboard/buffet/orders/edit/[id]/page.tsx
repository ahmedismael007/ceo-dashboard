import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import BuffetForm from "../../forms/OrderForm";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title={dict.buffet.buffet_order_edit}>
      <BuffetForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
