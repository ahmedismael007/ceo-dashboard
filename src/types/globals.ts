export type SupportedLocales = "en" | "ar";

export type LocaleParams = Promise<{
  lang: SupportedLocales;
  [key: string]: string;
}>;

export type FormProps<T> = {
  dict: any;
  lang: string;
  defaultValues?: Partial<T>;
};

export type AutoCompleteProps = {
  dict: any;
  lang: string;
  control: any;
  name?: string;
  label: string;
  fetchUrl?: string;
  optionLabel?: string;
  optionValue?: string;
  perPage?: number;
  rules?: any;
  size?: "small" | "medium" | undefined;
  onCreate?: () => void;
  mode?: AutoCompleteMode;
  addButtonLabel?: string;
};

export type PreDefinedSelectProps = {
  dict: any;
  control: any;
  errors: any;
  size?: "small" | "medium" | undefined;
  lang?: string;
  name?: string;
  label?: string;
};

export type SnackbarProps = {
  open: boolean;
  severity: "error" | "warning" | "info" | "success";
  message: string;
};

export type AutoCompleteMode = "chip" | "default";
