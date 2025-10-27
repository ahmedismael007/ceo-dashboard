import { LocaleParams } from "@/types/globals";
import Cards from "./components/Cards";
import { getDictionary } from "@/lib/utils/dictionaries";
import { Box } from "@mui/system";
import { Button } from "@mui/material";
import Link from "next/link";

const Page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <Box>
        <div className="flex justify-between gap-2 mt-4 ">
          <h1 className="text-3xl text-gray-700">
            {dict.buffet.buffet_product}
          </h1>
          <Button
            sx={{ borderRadius: 3 }}
            variant="contained"
            className="bg-primary "
          >
            <Link href={`/${lang}/dashboard/buffet/products/create`}>
              {dict.buffet.buffet_item_add}
            </Link>
          </Button>
        </div>

        <Cards dict={dict} lang={lang} />
      </Box>
    </div>
  );
};

export default Page;
