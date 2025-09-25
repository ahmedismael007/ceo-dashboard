import { Typography } from "@mui/material";
import React from "react";
import Projects from "./components/Projects";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div>
      <Typography variant="h5">{dict.project_management.projects}</Typography>
      <div className="pt-5">
        <Projects dict={dict} lang={lang} />
      </div>
    </div>
  );
};

export default page;
