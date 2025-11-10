import { getDictionary } from "@/lib/utils/clientDictionaries";
import { LocaleParams } from "@/types/globals";
import { Box, Button } from "@mui/material";
import React from "react";
import Link from "next/link";
// import Search from "./components/Search";
import Cards from "./components/Cards";
import Search from "./components/Search";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <div>
        <Box>
          <div className="flex justify-between gap-2 mt-4 ">
            <h1 className="text-3xl text-primary font-bold">
              {dict.products.services}
            </h1>
            <Button
              sx={{ borderRadius: 3 }}
              variant="contained"
              className="bg-primary"
            >
              <Link
                href={`/${lang}/dashboard/products/products-services/create`}
              >
                {dict.products.add_service}
              </Link>
            </Button>
          </div>
          <div className="pt-4 flex justify-center items-center">
            <Search dict={dict} lang={""} />
          </div>
          <Cards dict={dict} lang={lang} />
        </Box>
      </div>
    </div>
  );
};

export default page;
