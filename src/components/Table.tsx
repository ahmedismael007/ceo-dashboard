"use client";
import React from "react";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import { Button, Checkbox, Skeleton, Typography } from "@mui/material";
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
import { AxiosError } from "axios";
import EmptyState from "./EmptyState";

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
      <CheckIcon color="success" fontSize="small" />
    ) : (
      <CloseIcon color="error" fontSize="small" />
    );
  },
};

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
          message: res.message || "تم الحفظ بنجاح ✅",
          severity: "success",
        });
      })
      .catch((error: AxiosError<any>) => {
        setSnackbar({
          message: error.response?.data?.message || "Something went wrong 😢",
          severity: "error",
        });
      });
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      <div className="relative mt-5 py-5">
        <div className="flex justify-end gap-5 mb-5">
          <Button
            color="error"
            endIcon={<DeleteIcon />}
            onClick={handleDelete}
            disabled={selectedRows.size === 0}
          >
            حذف
          </Button>

          <Button
            endIcon={<EditIcon />}
            onClick={handleEdit}
            disabled={selectedRows.size !== 1}
          >
            تعديل
          </Button>

          <Button size="small" endIcon={<FileUploadIcon />}>
            استيراد من ملف Excel
          </Button>

          <Button size="small" endIcon={<FileDownloadIcon />}>
            تصدير لملف Excel
          </Button>

          <Button size="small" endIcon={<FilterListIcon />}>
            تصفية
          </Button>
          <Link href={`${pathname}/create`}>
            <Button variant="contained" size="small" endIcon={<AddIcon />}>
              إضافة
            </Button>
          </Link>
        </div>
        <div className="w-full max-w-full overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead className="bg-slate-100">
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
                        className={`%",
                          px-4 py-1 relative border-b border-slate-100
                        
                        `}
                        style={{
                          paddingLeft:
                            colIndex === 0 ? `${row.level * 20}px` : undefined,
                        }}
                      >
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
    </div>
  );
};

export default Table;
