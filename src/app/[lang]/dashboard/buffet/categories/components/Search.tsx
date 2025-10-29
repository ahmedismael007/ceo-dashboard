"use client";
import React, { useState, useEffect } from "react";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useIndex } from "@/lib/api/apiService";

const BuffetList = ({ dict, lang }: { dict: any; lang: string }) => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // 🕐 debounce for smoother typing
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(handler);
  }, [search]);

  const { data, isLoading } = useIndex<any>("buffet-categories", {
    search: debouncedSearch,
    sort_by: `title_${lang}`,
    sort_dir: "desc",
    per_page: 5,
  });

  return (
    <div className="space-y-6">
      {/* 🔍 Search Input */}
      <TextField
        fullWidth
        variant="outlined"
        placeholder={"Search buffet..."}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="primary" />
            </InputAdornment>
          ),
        }}
      />

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {Array.isArray(data) && data.length > 0 ? (
            data.map((buffet: any) => (
              <li key={buffet.id}>{buffet.name?.[lang] || "Unnamed Buffet"}</li>
            ))
          ) : (
            <p>No buffet categories found.</p>
          )}
        </ul>
      )}
    </div>
  );
};

export default BuffetList;
