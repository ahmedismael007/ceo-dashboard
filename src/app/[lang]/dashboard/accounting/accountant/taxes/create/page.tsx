import DynamicForm from "@/components/dynamic-form/DynamicForm";
import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import {
  FieldType,
  FormConfig,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";
import { LocaleParams } from "@/types/globals";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig: FormConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "accounting/tax-rates",
    method: FormMethod.POST,
    mode: FormMode.CREATE,
    layout: 1,
    sections: [
      {
        type: FormSectionType.FORM,
        layout: 2,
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
          {
            name: `tax_type`,
            label: dict.attributes.tax_type,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
          {
            name: `tax_rate`,
            label: dict.attributes.tax_rate,
            type: FieldType.NUMBER,
            dict: dict,
          },
          {
            name: `description`,
            label: dict.attributes.description,
            type: FieldType.TEXTAREA,
            dict: dict,
            colSpan: 2,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.create_tax_rate}>
      <DynamicForm config={formConfig} schema="tax" />
    </FormPage>
  );
};

export default page;
