import Table from "@/components/Table";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { Column } from "@/types/table";
import React from "react";

const page = async ({ params }: { params: LocaleParams }) => {
  const { lang } = await params;

  const dict = await getDictionary(lang);

  const columns: Column[] = [
    {
      key: "name",
      title: dict.attributes.customer_name,
    },
    {
      key: "phone",
      title: dict.attributes.phone,
    },
    {
      key: "email",
      title: dict.attributes.email,
    },
    {
      key: "country",
      title: dict.attributes.country,
      formatter: "country",
    },
    {
      key: "is_vat_registered",
      title: dict.attributes.is_vat_registered,
      formatter: "boolean",
    },
    {
      key: "tax_number",
      title: dict.attributes.tax_number,
    },
    {
      key: "building_number",
      title: dict.attributes.building_number,
    },
    {
      key: "street",
      title: dict.attributes.street,
    },
    {
      key: "district",
      title: dict.attributes.district,
    },
    {
      key: "city",
      title: dict.attributes.city,
    },
    {
      key: "postal_code",
      title: dict.attributes.postal_code,
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="accounting/customers"
      columns={columns}
      title={dict.sidebar.customers_and_suppliers}
    />
  );
};

export default page;
