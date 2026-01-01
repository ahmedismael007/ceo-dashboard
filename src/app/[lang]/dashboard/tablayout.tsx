import Header from "@/components/common/Header";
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
    <>
      <Navbar dict={dict} lang={lang} />
      <Header dict={dict} lang={lang} />
      <Box sx={{ p: 5 }}>{children}</Box>
    </>
  );
};

export default Dashboardlayout;
