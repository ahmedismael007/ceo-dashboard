import DynamicForm from "@/components/dynamic-form/DynamicForm";
import FormPage from "@/components/common/FormPage";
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
        type: FormSectionType.COMPONENT,
        component: Component.COMPANY_LOGO,
        layout: 2,
        colSpan: 2,
        title: dict.attributes.tenant_logo,
      },
      {
        type: FormSectionType.FORM,
        layout: 2,
        colSpan: 2,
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
          {
            name: "phone",
            label: dict.attributes.phone,
            type: FieldType.TEXT,
          },
          {
            name: "email",
            label: dict.attributes.email,
            type: FieldType.TEXT,
          },
          {
            name: "commercial_number",
            label: dict.attributes.commercial_number,
            type: FieldType.TEXT,
          },
          {
            name: "tax_number",
            label: dict.attributes.tax_number,
            type: FieldType.TEXT,
          },
          {
            name: "is_vat_registered",
            label: dict.attributes.is_vat_registered,
            type: FieldType.SELECT,
            options: [
              {
                label: dict.options.vat_registered,
                value: true,
              },
              {
                label: dict.options.vat_not_registered,
                value: false,
              },
            ],
            defaultValue: false,
          },
          {
            name: "fiscal_year_end",
            label: dict.attributes.fiscal_year_end,
            type: FieldType.DATE,
          },
          {
            name: "currency",
            label: dict.attributes.currency,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
          {
            name: `country`,
            label: dict.attributes.country,
            type: FieldType.AUTOCOMPLETE,
            lang: lang,
            dict: dict,
          },
        ],
      },

      {
        type: FormSectionType.FORM,
        title: dict.attributes.address,
        layout: 2,
        colSpan: 2,
        fields: [
          {
            name: `building_number`,
            label: dict.attributes.building_number,
            type: FieldType.TEXT,
            lang: lang,
            dict: dict,
          },
          {
            name: `street`,
            label: dict.attributes.street,
            type: FieldType.TEXT,
            lang: lang,
            dict: dict,
          },
          {
            name: `district`,
            label: dict.attributes.district,
            type: FieldType.TEXT,
            lang: lang,
            dict: dict,
          },
          {
            name: `city`,
            label: dict.attributes.city,
            type: FieldType.TEXT,
            lang: lang,
            dict: dict,
          },
          {
            name: `postal_code`,
            label: dict.attributes.postal_code,
            type: FieldType.TEXT,
            lang: lang,
            dict: dict,
          },
        ],
      },
    ],
  };
  return (
    <FormPage title={dict.pages.tenant_setting}>
      <DynamicForm config={formConfig} schema="tenant" />
    </FormPage>
  );
}
