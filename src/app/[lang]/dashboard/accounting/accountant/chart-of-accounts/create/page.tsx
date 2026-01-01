import FormPage from "@/components/common/FormPage";
import React from "react";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";
import DynamicForm from "@/components/dynamic-form/DynamicForm";
import {
  FieldType,
  FormConfig,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";
import { Box } from "@mui/system";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig: FormConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "accounting/chart-of-accounts",
    method: FormMethod.POST,
    mode: FormMode.CREATE,
    layout: 1,
    sections: [
      {
        type: FormSectionType.FORM,
        title: dict.attributes.account_type,
        layout: 1,
        fields: [
          {
            name: `parent_id`,
            label: dict.attributes.parent_id,
            type: FieldType.ACCOUNT,
            dict: dict,
          },
        ],
      },
      {
        type: FormSectionType.FORM,
        title: dict.attributes.account_info,
        layout: 1,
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
            name: `activity`,
            label: dict.attributes.activity,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
        ],
      },
      {
        type: FormSectionType.FORM,
        title: dict.attributes.how_to_use_account,
        layout: 1,
        fields: [
          {
            name: `is_payment_enabled`,
            label: dict.attributes.is_payment_enabled,
            type: FieldType.CHECKBOX,
            dict: dict,
          },
          {
            name: `show_in_expense_claims`,
            label: dict.attributes.show_in_expense_claims,
            type: FieldType.CHECKBOX,
            dict: dict,
          },
          {
            name: `is_bank`,
            label: dict.attributes.is_bank,
            type: FieldType.CHECKBOX,
            dict: dict,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.create_account}>
      <DynamicForm config={formConfig} schema="account" />
    </FormPage>
  );
};

export default page;
