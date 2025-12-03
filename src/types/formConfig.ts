import { text } from "stream/consumers";

export interface DynamicFormProps {
  config: FormConfig;
  schema?: any;
}
export interface FormConfig {
  dict: any;
  lang: string;
  submitUrl: string;
  method: FormMethod;
  mode?: FormMode;
  layout?: number;
  sections: FormSection[];
}

export interface FormSection {
  type: FormSectionType;
  title?: string;
  colSpan?: number;
  layout?: number;
  fields?: FormFieldConfig[];
  component?: Component;
}

export interface FormFieldConfig {
  name: string;
  label: string;
  type: FieldType;
  dict?: any;
  lang?: string;
  defaultValue?: any;
  placeholder?: string;
  size?: InputSize | undefined;
  options?: { label: string; value: any }[];
  colSpan?: number;
  fields?: FormFieldConfig[];
}

export enum FieldType {
  TEXT = "text",
  NUMBER = "number",
  SELECT = "select",
  CHECKBOX = "checkbox",
  RADIO = "radio",
  DATE = "date",
  ARRAY = "array",
  AUTOCOMPLETE = "autocomplete",
  FILE = "file",
  TEXTAREA = "textarea",
  ACCOUNT = "account",
}

export enum FormMethod {
  POST = "POST",
  PUT = "PUT",
}

export enum FormMode {
  CREATE = "create",
  EDIT = "edit",
}

export enum InputSize {
  SMALL = "small",
  MEDIUM = "medium",
}

export enum Component {
  LINE_ITEMS = "lineItems",
  COMPANY_DATA = "companyData",
  COMPANY_LOGO = "companyLogo",
}

export enum FormSectionType {
  FORM = "form",
  COMPONENT = "component",
}
