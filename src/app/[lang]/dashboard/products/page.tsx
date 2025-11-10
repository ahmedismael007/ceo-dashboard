import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";
import Services from "./components/Services";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <div className="mt-10 flex flex-col items-center justify-center">
      <h1 className="text-primary text-5xl font-bold ">
        {dict.products.cat_serivce}
      </h1>
      <Services dict={dict} lang={lang} />;
    </div>
  );
};

export default page;
