"use client";

import React, { useEffect, useState } from "react";
import { Typography, Checkbox, Skeleton, Box } from "@mui/material";
import { useParams } from "next/navigation";
import { show } from "@/lib/api/apiService";

interface ServiceView {
  id: number;
  country: string;
  ip_address: string;
  created_at: string;
  updated_at: string;
}

const ServiceViewsTable = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const [views, setViews] = useState<ServiceView[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [service, setService] = useState<any>(null);

  useEffect(() => {
    const fetchViews = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await show("services/services", id as string);
        const views = (data as { views?: any[] })?.views || [];
        setViews(views);
        setService(data);
      } catch (err: any) {
        setError(dict?.errors?.failed_to_load || "Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchViews();
  }, [id]);

  const toggleRow = (id: number) => {
    const newSelected = new Set(selectedRows);
    newSelected.has(id) ? newSelected.delete(id) : newSelected.add(id);
    setSelectedRows(newSelected);
  };

  if (error)
    return (
      <Typography color="error" className="mt-6">
        {error}
      </Typography>
    );

  return (
    <div className="relative mt-5 py-5">
      <div className="w-full max-w-full overflow-x-auto">
        <div className="text-start mb-6 mt-6 ">
          {loading ? (
            <Skeleton variant="text" width={200} height={32} />
          ) : (
            <h1 className="text-start font-bold text-2xl text-primary">
              {dict.products.service_name} : {service?.name?.[lang] ?? "-"}
            </h1>
          )}
        </div>

        {/* TABLE */}
        <table className="w-full table-auto border-collapse">
          <thead className="bg-slate-100">
            <tr>
              <th className="py-2 font-semibold text-start w-10">
                <Checkbox
                  size="small"
                  checked={
                    selectedRows.size === views.length && views.length > 0
                  }
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedRows(new Set(views.map((row) => row.id)));
                    } else {
                      setSelectedRows(new Set());
                    }
                  }}
                />
              </th>
              <th className="px-4 py-2 font-semibold text-start">
                {dict.products.id_address}
              </th>
              <th className="px-4 py-2 font-semibold text-start">
                {dict.products.country}
              </th>
              <th className="px-4 py-2 font-semibold text-start">
                {dict.products.date}
              </th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td className="px-4 py-2">
                    <Skeleton variant="rectangular" width={20} height={20} />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton variant="text" width={100} />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton variant="text" width={80} />
                  </td>
                  <td className="px-4 py-2">
                    <Skeleton variant="text" width={120} />
                  </td>
                </tr>
              ))
            ) : views.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500 font-medium"
                >
                  {dict.products.no_views || "No views found"}
                </td>
              </tr>
            ) : (
              views.map((view) => (
                <tr key={view.id}>
                  <td>
                    <Checkbox
                      size="small"
                      checked={selectedRows.has(view.id)}
                      onChange={() => toggleRow(view.id)}
                    />
                  </td>
                  <td className="px-4 py-1 border-b border-slate-100">
                    {view.ip_address}
                  </td>
                  <td className="px-4 py-1 border-b border-slate-100">
                    {view.country}
                  </td>
                  <td className="px-4 py-1 border-b border-slate-100">
                    {new Date(view.created_at).toLocaleString(
                      lang === "ar" ? "ar-EG" : "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      }
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceViewsTable;
