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
    submitUrl: "accounting/customers",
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
            name: `name`,
            label: dict.attributes.name,
            type: FieldType.TEXT,
          },
          {
            name: `phone`,
            label: dict.attributes.phone,
            type: FieldType.TEXT,
          },
          {
            name: `email`,
            label: dict.attributes.email,
            type: FieldType.TEXT,
          },
          {
            name: `tax_number`,
            label: dict.attributes.tax_number,
            type: FieldType.TEXT,
          },
          {
            name: `is_vat_registered`,
            label: dict.attributes.is_vat_registered,
            type: FieldType.SELECT,
            options: [
              {
                label: dict.options.vat_registered,
                value: 1,
              },
              {
                label: dict.options.vat_not_registered,
                value: 0,
              },
            ],
            defaultValue: false,
            colSpan: 2,
          },
        ],
      },
      {
        type: FormSectionType.FORM,
        title: dict.attributes.address,
        layout: 2,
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
          {
            name: `country`,
            label: dict.attributes.country,
            type: FieldType.AUTOCOMPLETE,
            lang: lang,
            dict: dict,
          },
        ],
      },
    ],
  };

  return (
    <FormPage title={dict.pages.create_customer}>
      <DynamicForm config={formConfig} schema="customer" />
    </FormPage>
  );
};

export default page;
