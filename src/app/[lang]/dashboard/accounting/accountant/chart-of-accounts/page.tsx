import { Box } from "@mui/material";
import Table from "@/components/Table";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";
import { Column } from "@/types/table";

export default async function ChartOfAccounts({
  params,
}: {
  params: LocaleParams;
}) {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    { key: "account_code", title: dict.attributes.account_code },
    { key: "name", title: dict.attributes.name, formatter: "localized" },
    {
      key: "activity",
      title: dict.attributes.activity,
    },
    {
      key: "show_in_expense_claims",
      title: dict.attributes.show_in_expense_claims,
      formatter: "boolean",
    },
    {
      key: "is_payment_enabled",
      title: dict.attributes.is_payment_enabled,
      formatter: "boolean",
    },
  ];

  return (
    <Box>
      <Table
        dict={dict}
        lang={lang}
        columns={columns}
        path="accounting/chart-of-accounts"
        title={dict.sidebar.accounts_charts}
      />
    </Box>
  );
}
