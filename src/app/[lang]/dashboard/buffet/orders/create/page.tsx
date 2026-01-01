import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { SupportedLocales } from "@/types/globals";
import React from "react";
import OrderForm from "../forms/OrderForm";

const page = async ({
  params,
}: {
  params: Promise<{ lang: SupportedLocales }>;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <FormPage title={dict.buffet.buffet_order_add}>
      <OrderForm dict={dict} lang={lang}></OrderForm>
    </FormPage>
  );
};

export default page;
