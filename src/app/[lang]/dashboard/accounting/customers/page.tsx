"use client";
import SpreadSheet from "@/components/spreadsheet/Spreadsheet";
import { useLocale } from "@/context/LocaleContext";
import { Column } from "@/types/table";
import { GridColDef } from "@mui/x-data-grid";
import React from "react";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import api from "@/lib/api/api";
import Image from "next/image";

const page = () => {
  const { dict, lang } = useLocale();

  const [countries, setCountries] = React.useState([]);

  React.useEffect(() => {
    api
      .get(process.env.NEXT_PUBLIC_API_URL + "/accounting/countries", {
        headers: { "Accept-Language": lang },
      })
      .then((res) => setCountries(res.data.data))
      .catch(() => setCountries([]));
  }, []);

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: dict.attributes.customer_name,
    },
    {
      field: "phone",
      headerName: dict.attributes.phone,
    },
    {
      field: "email",
      headerName: dict.attributes.email,
    },
    {
      field: "country",
      headerName: dict.attributes.country,
      valueGetter: (val: any) => {
        if (!val || !countries.length) return "-";
        const country: any = countries.find((c: any) => c.iso3 === val);
        return country.label;
      },
      renderCell: (params) => {
        const country: any = countries.find(
          (c: any) => c.label === params.value
        );
        return (
          <div className="flex items-center gap-3">
            <p>{country.label}</p>
            <Image
              src={country.flag}
              alt={country.label}
              width={10}
              height={5}
              className="w-6 h-4"
            />
          </div>
        );
      },
    },
    {
      field: "is_vat_registered",
      headerName: dict.attributes.is_vat_registered,
      renderCell: (params) =>
        params.value == true ? (
          <CheckIcon color="success" />
        ) : (
          <CloseIcon color="error" />
        ),
    },
    {
      field: "tax_number",
      headerName: dict.attributes.tax_number,
    },
    {
      field: "building_number",
      headerName: dict.attributes.building_number,
    },
    {
      field: "street",
      headerName: dict.attributes.street,
    },
    {
      field: "district",
      headerName: dict.attributes.district,
    },
    {
      field: "city",
      headerName: dict.attributes.city,
    },
    {
      field: "postal_code",
      headerName: dict.attributes.postal_code,
    },
  ];

  return (
    <SpreadSheet
      dict={dict}
      lang={lang}
      fetchUrl="accounting/customers"
      columns={columns}
      title={dict.sidebar.customers_and_suppliers}
    />
  );
};

export default page;
