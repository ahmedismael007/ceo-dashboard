import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Card, Typography } from "@mui/material";
import React from "react";
import Vision from "./components/Vision";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  return (
    <div>
      <Card>
        <Vision dict={dict} lang={lang} />
      </Card>
    </div>
  );
};

export default page;
