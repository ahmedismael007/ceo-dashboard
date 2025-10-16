"use client";
import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  CircularProgress,
  Typography,
} from "@mui/material";
import { Search } from "@mui/icons-material";
import api from "@/lib/api/api"; // your axios instance

type SearchBarListProps<T> = {
  /** Full endpoint URL, e.g. `/buffet` or `/branches` */
  endpoint: string;
  /** Function to render each search result */
  renderItem: (item: T) => React.ReactNode;
  /** Optional placeholder text */
  placeholder?: string;
};

export default function SearchBarList<T>({
  endpoint,
  renderItem,
  placeholder = "Search...",
}: SearchBarListProps<T>) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(timer);
  }, [query]);

  // fetch data
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await api.get(`${endpoint}?search=${debouncedQuery}`);
        setResults(res.data.data || res.data || []);
      } catch (err: any) {
        console.error(err);
        setError("حدث خطأ أثناء البحث ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [debouncedQuery, endpoint]);

  return (
    <Box>
      {/* Search Field */}
      <TextField
        fullWidth
        size="small"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        variant="outlined"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search sx={{ color: "text.secondary" }} />
            </InputAdornment>
          ),
        }}
        sx={{
          mb: 3,
          "& .MuiOutlinedInput-root": {
            borderRadius: 3,
            bgcolor: "background.paper",
          },
        }}
      />

      {/* Loading */}
      {loading && (
        <Box className="flex justify-center py-8">
          <CircularProgress size={28} />
        </Box>
      )}

      {/* Error */}
      {error && (
        <Typography color="error" textAlign="center">
          {error}
        </Typography>
      )}

      {/* Results */}
      {!loading && !error && (
        <Box className="grid gap-4 md:grid-cols-3">
          {results.length > 0 ? (
            results.map((item, i) => (
              <React.Fragment key={i}>{renderItem(item)}</React.Fragment>
            ))
          ) : debouncedQuery ? (
            <Typography color="text.secondary" textAlign="center" mt={2}>
              لا توجد نتائج
            </Typography>
          ) : null}
        </Box>
      )}
    </Box>
  );
}
