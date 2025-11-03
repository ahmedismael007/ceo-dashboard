import { Box } from "@mui/material";
import Table from "@/components/Table";
import { Column } from "@/types/spreadsheet";
import { LocaleParams } from "@/types/globals";
import { getDictionary } from "@/lib/utils/dictionaries";

export default async function ChartOfAccounts({
  params,
}: {
  params: LocaleParams;
}) {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    { key: "account_code", title: "كود الحساب" },
    { key: "name", title: "اسم الحساب", formatter: "localized" },
    { key: "activity", title: "نوع التدفق النقدي" },
    {
      key: "show_in_expense_claims",
      title: "إظهار في مطالبات المصروفات",
      formatter: "boolean",
    },
    {
      key: "is_payment_enabled",
      title: "تفعيل عمليات الدفع",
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
        title="شجرة الحسابات"
      />
    </Box>
  );
}
