import { Dictionary, SupportedLocales } from "@/types/globals";

export type FieldType =
  | "text"
  | "number"
  | "select"
  | "date"
  | "textarea"
  | "checkbox"
  | "radio"
  | "autocomplete"
  | "file";

export type Option = {
  label: string;
  value: string | number | boolean | Date;
};

export type FieldSize = "small" | "medium" | undefined;

export type BaseField = {
  control?: any;
  name: string;
  label: string;
  required?: boolean;
  size?: FieldSize;
  colSpan?: number;
};

export type TextField = BaseField & {
  type: "text" | "number";
};
export type TextareaField = BaseField & {
  type: "textarea";
  rows?: number;
};

export type SelectField = BaseField & {
  type: "select";
  options: Option[];
};

export type AutoCompleteField = BaseField & {
  type: "autocomplete";
  lang?: string;
  fetchUrl?: string;
  optionLabel?: string;
  optionValue?: string;
  addButtonLabel?: string;
  form?: React.Component;
};

export type FieldConfig =
  | TextField
  | TextareaField
  | SelectField
  | AutoCompleteField;

export type FieldsRendererProps = {
  fields: FieldConfig[];
  control: any;
  dict?: Dictionary;
  lang?: SupportedLocales;
};

export type FormFields = FieldConfig[];

export type SubmitButtonProps = {
  title: string;
  loading: boolean;
};
