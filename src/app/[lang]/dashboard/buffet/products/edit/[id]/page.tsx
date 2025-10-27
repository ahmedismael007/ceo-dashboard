import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import BuffetItemForm from "../../forms/BuffetItemForm";
import { show } from "@/lib/api/apiService";
const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return (
    <CreatePageLayout title={dict.buffet.buffet_item_edit}>
      <BuffetItemForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
};

export default page;
