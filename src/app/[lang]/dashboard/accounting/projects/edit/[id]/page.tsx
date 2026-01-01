import DynamicForm from "@/components/dynamic-form/DynamicForm";
import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import {
  FieldType,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";
import { LocaleParams } from "@/types/globals";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "accounting/projects",
    method: FormMethod.PUT,
    mode: FormMode.EDIT,
    layout: 2,
    sections: [
      {
        type: FormSectionType.FORM,
        fields: [
          {
            name: `name`,
            label: dict.attributes.name,
            type: FieldType.TEXT,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.edit_project}>
      <DynamicForm config={formConfig} schema="project" />
    </FormPage>
  );
};

export default page;
