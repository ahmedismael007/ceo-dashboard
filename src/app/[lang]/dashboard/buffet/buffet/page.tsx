import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";
import { Box } from "@mui/system";
import { Button } from "@mui/material";
import Link from "next/link";
import BuffetCards from "./components/BuffetCards";
import { Search } from "@mui/icons-material";
import SearchList from "./components/SearchList";

const Page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <Box>
        <div className="flex justify-between gap-2 mt-4 ">
          <h1 className="text-3xl text-gray-700">{dict.buffet.buffet}</h1>
          <Button
            variant="contained"
            sx={{ borderRadius: 3 }}
            className="bg-primary "
          >
            <Link href={`/${lang}/dashboard/buffet/buffet/create`}>
              {dict.buffet.add_buffet_category}
            </Link>
          </Button>
        </div>

        <BuffetCards dict={dict} lang={lang} />
      </Box>
    </div>
  );
};

export default Page;
