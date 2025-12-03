import DynamicForm from "@/components/dynamic-form/DynamicForm";
import FormPage from "@/components/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import {
  Component,
  FieldType,
  FormConfig,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";
import { LocaleParams } from "@/types/globals";
import React from "react";

export default async function page({ params }: { params: LocaleParams }) {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig: FormConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "tenants",
    method: FormMethod.PUT,
    mode: FormMode.EDIT,
    layout: 2,
    sections: [
      {
        type: FormSectionType.FORM,
        layout: 1,
        title: dict.attributes.tenant_details,
        fields: [
          {
            name: `name.${lang}`,
            label: dict.attributes.name,
            type: FieldType.TEXT,
          },
          {
            name: `name.en`,
            label: dict.attributes.name_in_english,
            type: FieldType.TEXT,
          },
        ],
      },
      {
        type: FormSectionType.COMPONENT,
        component: Component.COMPANY_LOGO,
        layout: 1,
        title: dict.attributes.tenant_logo,
      },
    ],
  };
  return (
    <FormPage title={dict.pages.tenant_setting}>
      <DynamicForm config={formConfig} schema="tax" />
    </FormPage>
  );
}
