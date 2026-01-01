import Navbar from "@/components/common/Navbar";
import Sidebar from "@/components/common/Sidebar";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Box } from "@mui/system";
import React from "react";

const Dashboardlayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: LocaleParams;
}) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <Box className="flex flex-col w-full h-screen overflow-hidden">
      <Box className="flex flex-1 overflow-hidden">
        <Sidebar dict={dict} lang={lang} />

        <Box className="flex flex-col flex-1 overflow-auto">
          <Navbar dict={dict} lang={lang} />

          <Box className="flex-1 p-5">{children}</Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboardlayout;
