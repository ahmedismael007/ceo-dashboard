"use client";
import Table from "@/components/table/Table";
import { Column } from "@/types/spreadsheet";
import { getDictionary } from "@/lib/utils/clientDictionaries";
import { useParams } from "next/navigation";
import { SupportedLocales } from "@/types/globals";
import React from "react";

const BranchesPage = () => {
  const params = useParams();
  const lang = params.lang as SupportedLocales;
  const [dict, setDict] = React.useState<any>(null);

  React.useEffect(() => {
    getDictionary(lang).then(setDict);
  }, [lang]);

  if (!dict) return <div>Loading...</div>;

  const columns: Column[] = [
    {
      key: "id",
      title: "ID",
      tasks: null,
    },
    {
      key: "name",
      title: dict.attributes?.name || "Name",
      formatter: "localized",
      tasks: null,
    },
    {
      key: "address",
      title: dict.attributes?.address || "Address",
      tasks: null,
    },
    {
      key: "manager",
      title: dict.organizational_structure?.manager || "Manager",
      formatter: "manager_name",
      tasks: null,
    },
    {
      key: "status",
      title: dict.attributes?.status || "Status",
      formatter: "boolean",
      tasks: null,
    },
  ];

  return (
    <Table
      dict={dict}
      lang={lang}
      path="branches"
      title={dict.sidebar?.branches || "Branches"}
      columns={columns}
    />
  );
};

export default BranchesPage;
