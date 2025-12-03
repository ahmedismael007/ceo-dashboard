import { redirect } from "next/navigation";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  redirect(`/${lang}/dashboard/accounting/accountant/chart-of-accounts`);
};

export default page;
