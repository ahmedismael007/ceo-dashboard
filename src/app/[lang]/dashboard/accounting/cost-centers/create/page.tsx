import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import DynamicForm from "@/components/dynamic-form/DynamicForm";
import {
  FieldType,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "accounting/cost-centers",
    method: FormMethod.POST,
    mode: FormMode.CREATE,
    layout: 2,
    sections: [
      {
        type: FormSectionType.FORM,
        fields: [
          {
            name: `name.${lang}`,
            label: dict.attributes.name,
            type: FieldType.TEXT,
          },
          {
            name: "name.en",
            label: dict.attributes.name_in_english,
            type: FieldType.TEXT,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.create_cost_center}>
      <DynamicForm config={formConfig} schema="costCenter" />
    </FormPage>
  );
};

export default page;
