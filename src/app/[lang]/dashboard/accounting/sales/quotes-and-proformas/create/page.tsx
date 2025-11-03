import CreatePageLayout from "@/components/CreatePageLayout";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import QuoteForm from "../forms/QuoteForm";

export default async function ({ params }: { params: LocaleParams }) {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <CreatePageLayout title="إضافة عرض سعر جديد">
      <QuoteForm dict={dict} lang={lang} />
    </CreatePageLayout>
  );
}
