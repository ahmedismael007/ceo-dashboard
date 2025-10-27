import CreatePageLayout from "@/components/CreatePageLayout";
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
    <CreatePageLayout title={dict.buffet.buffet_order_add}>
      <OrderForm dict={dict} lang={lang}></OrderForm>
    </CreatePageLayout>
  );
};

export default page;
