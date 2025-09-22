import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Typography } from "@mui/material";
import React from "react";
import OrganizationStructure from "./components/OrganizationStructure";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <div>
      <Typography variant="h4">{dict.org_structure.org_structure}</Typography>
      <div className="pt-5">
        <OrganizationStructure dict={dict} lang={lang} />
      </div>
    </div>
  );
};

export default page;
