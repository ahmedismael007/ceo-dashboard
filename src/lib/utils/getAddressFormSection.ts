import { FieldType, FormSectionType } from "@/types/formConfig";

export default function getAddressFormSection(dict: any, lang: string) {
  const form = {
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
      {
        name: `country`,
        label: dict.attributes.country,
        type: FieldType.AUTOCOMPLETE,
        lang: lang,
        dict: dict,
      },
    ],
  };

  return form;
}
