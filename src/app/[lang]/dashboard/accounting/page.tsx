import { redirect } from "next/navigation";
import React from "react";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  redirect(`/${lang}/dashboard/accounting/dashboard`);
  return <div></div>;
};

export default page;
