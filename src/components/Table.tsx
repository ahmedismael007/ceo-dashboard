"use client";
import React, { useEffect } from "react";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import { Button, Checkbox, Paper, Skeleton, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import FilterListIcon from "@mui/icons-material/FilterList";
import { TableProps } from "@/types/table";
import { destroy, useIndex } from "@/lib/api/apiService";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import SnackbarAlert from "./Snackbar";
import axios, { AxiosError } from "axios";
import EmptyState from "./EmptyState";
import Image from "next/image";
import { Box } from "@mui/system";
import api from "@/lib/api/api";

function flattenTreeWithLevel(nodes: any[], level = 0): any[] {
  let result: any[] = [];

  nodes?.forEach((node) => {
    const { children, ...rest } = node;
    result.push({ ...rest, level });
    if (children && children.length > 0) {
      result = result.concat(flattenTreeWithLevel(children, level + 1));
    }
  });
  return result;
}

const Table: React.FC<TableProps> = ({ dict, lang, path, title, columns }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [countries, setCountries] = React.useState([]);

  useEffect(() => {
    api
      .get(process.env.NEXT_PUBLIC_API_URL + "/accounting/countries", {
        headers: { "Accept-Language": lang },
      })
      .then((res) => setCountries(res.data.data))
      .catch(() => setCountries([]));
  }, []);

  const formatters: {
    [key: string]: (val: any, lang?: string) => React.ReactNode;
  } = {
    percent: (val) => (val != null ? `${val}%` : "-"),
    localized: (val, lang = "en") => {
      if (!val) return "-";
      try {
        const nameObj = typeof val === "string" ? JSON.parse(val) : val;
        return nameObj[lang] ?? nameObj["ar"] ?? "-";
      } catch {
        return "-";
      }
    },
    manager_name: (val) => {
      if (!val) return "-";
      return val.name || val.display_name || val.username || "-";
    },
    boolean: (val) => {
      const isActive =
        val === true || val === 1 || val === "active" || val === "1";
      return isActive ? (
        <div className="w-full text-center">
          <CheckIcon color="success" fontSize="small" />
        </div>
      ) : (
        <div className="w-full text-center">
          <CloseIcon color="error" fontSize="small" />
        </div>
      );
    },
    country: (val) => {
      if (!val || !countries.length) return "-";
      const country: any = countries.find((c: any) => c.iso3 === val);
      return country ? (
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
      ) : (
        "-"
      );
    },
  };

  const { res, data, isLoading, error, mutate } = useIndex<any>(path);

  const flatData = data ? flattenTreeWithLevel(data) : [];

  const [selectedRows, setSelectedRows] = React.useState<Set<number>>(
    new Set()
  );

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const toggleRow = (id: number) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const handleEdit = () => {
    const rowID = Array.from(selectedRows)[0];
    router.push(`${pathname}/edit/${rowID}`);
  };

  const handleDelete = () => {
    const rows = Array.from(selectedRows);

    destroy(path, rows)
      .then((res: any) => {
        setSelectedRows(new Set());
        mutate();
        setSnackbar({
          message: res.message,
          severity: "success",
        });
      })
      .catch((error: AxiosError<any>) => {
        setSnackbar({
          message: error.response?.data?.message,
          severity: "error",
        });
      });
  };

  return (
    <Box className="rounded">
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <div className="relative">
        <div className="flex justify-end gap-5 mb-5">
          <Button
            color="error"
            startIcon={<DeleteIcon />}
            onClick={handleDelete}
            disabled={selectedRows.size === 0}
          >
            حذف
          </Button>

          <Button
            startIcon={<EditIcon />}
            onClick={handleEdit}
            sx={{ color: "primary.main" }}
            disabled={selectedRows.size !== 1}
          >
            تعديل
          </Button>

          <Button sx={{ color: "primary.main" }} startIcon={<FileUploadIcon />}>
            استيراد من ملف Excel
          </Button>

          <Button
            sx={{ color: "primary.main" }}
            startIcon={<FileDownloadIcon />}
          >
            تصدير لملف Excel
          </Button>

          <Button sx={{ color: "primary.main" }} startIcon={<FilterListIcon />}>
            تصفية
          </Button>
          <Link href={`${pathname}/create`}>
            <Button variant="contained" startIcon={<AddIcon />}>
              إضافة
            </Button>
          </Link>
        </div>
        <div className="w-full max-w-full overflow-x-auto pe-1">
          <table className="w-full table-auto border-separate border-spacing-y-3 text-nowrap">
            <thead className="bg-transparent">
              <tr>
                <th className="font-semibold text-start w-10">
                  <Checkbox
                    size="small"
                    checked={
                      selectedRows.size === flatData.length &&
                      flatData.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedRows(new Set(flatData.map((row) => row.id)));
                      } else {
                        setSelectedRows(new Set());
                      }
                    }}
                  />
                </th>
                {columns.map((col, colIndex) => (
                  <th
                    key={colIndex}
                    className={`
                    px-4 py-2 font-semibold text-start text-nowrap
                
                  `}
                  >
                    {col.title} <SwapVertIcon />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {flatData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td>
                    <Checkbox
                      size="small"
                      checked={selectedRows.has(row.id)}
                      onChange={() => toggleRow(row.id)}
                    />
                  </td>
                  {columns.map((col, colIndex) => {
                    const value = row[col.key];
                    const display = col.formatter
                      ? formatters[col.formatter](value, lang)
                      : value ?? "-";
                    return (
                      <td
                        key={colIndex}
                        className={` 
                          p-4 relative 
                        
                        `}
                      >
                        <div
                          className={`absolute top-0 left-0 -z-10 w-full h-full `}
                        ></div>
                        {display}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {snackbar && (
        <SnackbarAlert
          message={snackbar.message}
          severity={snackbar.severity}
        />
      )}
    </Box>
  );
};

export default Table;
