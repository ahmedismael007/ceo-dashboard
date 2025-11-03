import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";

export default async function ({ params }: { params: LocaleParams }) {
  const { lang } = await params;

  const dict = await getDictionary(lang);
}
