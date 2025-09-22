export type SupportedLocales = "en" | "ar"
export type LocaleParams = Promise<{ lang: SupportedLocales, [key: string]: string }>
export type FormProps<T> = {
    dict: any;
    lang: string;
    defaultValues?: Partial<T>;
}