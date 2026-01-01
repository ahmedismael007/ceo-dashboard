import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import ProjectForm from "@/components/forms/accounting/forms/ProjectForm";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return <ProjectForm dict={dict} title={dict.pages.create_project} />;
};

export default page;
