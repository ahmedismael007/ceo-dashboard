import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/spreadsheet";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);
  const columns: Column[] = [
    {
      key: "status",
      title: "الحالة",
    },
    {
      key: "asset_number",
      title: "رقم الأصل",
    },
    {
      key: "name",
      title: "الاسم",
    },
    {
      key: "purchase_date",
      title: "تاريخ الشراء",
    },
    {
      key: "purchase_cost",
      title: "تكلفة الشراء",
    },
    {
      key: "salvage_value",
      title: "قيمة الخردة",
    },
    {
      key: "life_in_months",
      title: "العمر الانتاجي بالاشهر",
    },
    {
      key: "depreciation_start_month",
      title: "تاريخ بدء الإهلاك",
    },
    {
      key: "current_book_value",
      title: "القيمة الدفترية اليوم",
    },
    {
      key: "depreciated_until",
      title: "مستهلك لغاية",
    },
    {
      key: "fixed_asset_account",
      title: "حساب الأصل الثابت",
    },
    {
      key: "depreciation_account",
      title: "حساب الإهلاك",
    },
    {
      key: "accumulated_depreciation_account",
      title: "حساب الإهلاك المتراكم",
    },
    {
      key: "cost_center_id",
      title: "مركز التكلفة",
    },
    {
      key: "project_id",
      title: "المشروع",
    },
  ];
  return (
    <div>
      <Table
        dict={dict}
        lang={lang}
        path="accounting/fixed-assets"
        columns={columns}
        title={dict.sidebar.fixed_assets}
      />
    </div>
  );
};

export default page;
