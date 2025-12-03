import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import React from "react";
import BankAccounts from "./components/BankAccounts";
import { Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Link from "next/link";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  return (
    <div>
      <div className="flex justify-between mb-10">
        <Typography variant="h6">{dict.sidebar.bank_accounts}</Typography>
        <div>
          <Link href={"bank-accounts/create"}>
            <Button variant="contained" startIcon={<AddIcon />}>
              {dict.buttons.create}
            </Button>
          </Link>
        </div>
      </div>
      <BankAccounts dict={dict} lang={lang} />
    </div>
  );
};

export default page;
