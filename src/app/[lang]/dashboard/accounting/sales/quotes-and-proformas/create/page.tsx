import FormPage from "@/components/common/FormPage";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import DynamicForm from "@/components/dynamic-form/DynamicForm";
import { getQuoteSchema } from "../../../../../../../schemas/quoteSchema";
import {
  Component,
  FieldType,
  FormMethod,
  FormMode,
  FormSectionType,
} from "@/types/formConfig";

export default async function ({ params }: { params: LocaleParams }) {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const formConfig = {
    dict: dict,
    lang: lang,
    submitUrl: "accounting/quotes-and-proformas",
    method: FormMethod.POST,
    mode: FormMode.CREATE,
    layout: 2,
    sections: [
      {
        type: FormSectionType.FORM,
        fields: [
          {
            name: "quote_number",
            label: dict.attributes.quote_number,
            type: FieldType.TEXT,
          },
          {
            name: "customer_id",
            label: dict.attributes.customer_id,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
          {
            name: "currency",
            label: dict.attributes.currency,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
          {
            name: "date",
            label: dict.attributes.date,
            type: FieldType.DATE,
            dict: dict,
          },
          {
            name: "purchase_order",
            label: dict.attributes.purchase_order,
            type: FieldType.TEXT,
            dict: dict,
          },
          {
            name: "project_id",
            label: dict.attributes.project_id,
            type: FieldType.AUTOCOMPLETE,
            dict: dict,
          },
          {
            name: "reference",
            label: dict.attributes.reference,
            type: FieldType.TEXT,
            dict: dict,
          },
        ],
      },
      {
        type: FormSectionType.COMPONENT,
        component: Component.COMPANY_DATA,
      },
      {
        type: FormSectionType.COMPONENT,
        component: Component.LINE_ITEMS,
        colSpan: 2,
      },
    ],
  };

  return (
    <FormPage title="إضافة عرض سعر جديد">
      <DynamicForm config={formConfig} schema="quote" />
    </FormPage>
  );
}
