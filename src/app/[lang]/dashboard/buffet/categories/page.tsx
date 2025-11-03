import { LocaleParams } from "@/types/globals";
import Cards from "./components/Cards";
import { getDictionary } from "@/lib/utils/dictionaries";
import { Box } from "@mui/system";
import { Button } from "@mui/material";
import Link from "next/link";
import Search from "./components/Search";
const Page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <Box>
        <div className="flex justify-between gap-2 mt-4 ">
          <h1 className="text-2xl text-primary font-bold sm:text-2xl lg:text-3xl">
            {dict.buffet.buffet_category}
          </h1>

          <Button
            variant="contained"
            sx={{
              borderRadius: 3,
              bgcolor: "primary.main",
              px: { xs: 2, sm: 3, md: 4, lg: 5 },
              fontSize: { xs: "0.75rem", sm: "0.875rem", md: "1rem" },
            }}
          >
            <Link href={`/${lang}/dashboard/buffet/categories/create`}>
              {dict.buffet.add_buffet_category}
            </Link>
          </Button>
        </div>

        <div className="pt-4 flex justify-center items-center">
          <Search dict={dict} lang={""} />
        </div>
        <Cards dict={dict} lang={lang} />
      </Box>
    </div>
  );
};

export default Page;
