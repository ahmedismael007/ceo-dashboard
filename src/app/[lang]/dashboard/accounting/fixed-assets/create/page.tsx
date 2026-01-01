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
    submitUrl: "accounting/fixed-assets",
    method: FormMethod.POST,
    mode: FormMode.CREATE,
    layout: 1,
    sections: [
      {
        type: FormSectionType.FORM,
        title: dict.attributes.basic_info,
        layout: 2,
        fields: [
          {
            name: `asset_number`,
            label: dict.attributes.asset_number,
            type: FieldType.TEXT,
          },
          {
            name: `name`,
            label: dict.attributes.name,
            type: FieldType.TEXT,
          },
          {
            name: `purchase_date`,
            label: dict.attributes.purchase_date,
            type: FieldType.DATE,
          },
          {
            name: `purchase_cost`,
            label: dict.attributes.purchase_cost,
            type: FieldType.NUMBER,
          },
          {
            name: `salvage_value`,
            label: dict.attributes.salvage_value,
            type: FieldType.NUMBER,
          },
          {
            name: `life_in_months`,
            label: dict.attributes.life_in_months,
            type: FieldType.NUMBER,
          },
          {
            name: `depreciation_start_month`,
            label: dict.attributes.depreciation_start_month,
            type: FieldType.DATE,
          },
          {
            name: `fixed_asset_account`,
            label: dict.attributes.fixed_asset_account,
            type: FieldType.ACCOUNT,
            lang: lang,
            dict: dict,
          },
          {
            name: `depreciation_account`,
            label: dict.attributes.depreciation_account,
            type: FieldType.ACCOUNT,
            lang: lang,
            dict: dict,
          },
          {
            name: `accumulated_depreciation_account`,
            label: dict.attributes.accumulated_depreciation_account,
            type: FieldType.ACCOUNT,
            lang: lang,
            dict: dict,
          },
        ],
      },
      {
        type: FormSectionType.FORM,
        title: dict.attributes.extra_info,
        layout: 2,
        fields: [
          {
            name: `cost_center_id`,
            label: dict.attributes.cost_center_id,
            type: FieldType.AUTOCOMPLETE,
            lang: lang,
            dict: dict,
          },
          {
            name: `project_id`,
            label: dict.attributes.project_id,
            type: FieldType.AUTOCOMPLETE,
            lang: lang,
            dict: dict,
          },
          {
            name: `notes`,
            label: dict.attributes.notes,
            type: FieldType.TEXTAREA,
            lang: lang,
            dict: dict,
            colSpan: 2,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.create_fixed_asset}>
      <DynamicForm config={formConfig} schema="fixedAsset" />
    </FormPage>
  );
};

export default page;
