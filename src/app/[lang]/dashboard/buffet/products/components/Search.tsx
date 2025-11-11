"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Paper,
  MenuItem,
  MenuList,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import { useIndex } from "@/lib/api/apiService";
import Image from "next/image";
import { useRouter } from "next/navigation";
interface BuffetCategory {
  id: number;
  buffet_id: number;
  name: { [lang: string]: string };

  description: {
    en: string;
    ar: string;
  };
  image_url: string;
  created_at: string;
  updated_at: string;
}

const BuffetList = ({ dict, lang }: { dict: any; lang: string }) => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedBuffet, setSelectedBuffet] = useState<BuffetCategory | null>(
    null
  );
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 700);
    return () => clearTimeout(handler);
  }, [search]);

  const { res, data, isLoading, mutate } = useIndex<any>(
    "buffet/buffet-items",
    {
      search: debouncedSearch.trim() || undefined,
      sort_by: `name${lang}`,
      sort_dir: "asc",
      per_page: 5,
    }
  );

  const buffetList = res?.data?.data || res?.data || data || [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    setIsDropdownOpen(true);
    if (value === "") setSelectedBuffet(null);
  };

  // Handle buffet selection from dropdown
  const handleBuffetSelect = (buffet: BuffetCategory) => {
    setSelectedBuffet(buffet);
    setSearch(buffet.name[lang]);
    setIsDropdownOpen(false);
    router.push(`products/${buffet.id}`);
  };

  // Clear search and selection
  const handleClearSearch = () => {
    setSearch("");
    setSelectedBuffet(null);
    setIsDropdownOpen(false);
    mutate();
  };

  return (
    <div className="space-y-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* 🔍 Search Input with Dropdown */}
      <div ref={searchRef} className="relative">
        <div className="flex gap-3 items-center">
          <div className="flex-1 relative">
            <TextField
              fullWidth
              variant="outlined"
              placeholder={dict.attributes.search}
              value={search ?? ""}
              onChange={handleSearchChange}
              onFocus={() => setIsDropdownOpen(true)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
                endAdornment: search && (
                  <InputAdornment position="end">
                    <Button
                      size="small"
                      onClick={handleClearSearch}
                      className="min-w-0 p-1"
                    >
                      <ClearIcon fontSize="small" />
                    </Button>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "99px",
                },
              }}
            />

            {/* Dropdown Menu */}
            {isDropdownOpen && search && (
              <Paper
                className={`absolute top-full left-0 right-0 z-10 mt-1 max-h-60 overflow-auto shadow-lg ${
                  lang === "ar" ? "text-right" : "text-left"
                }`}
              >
                {isLoading ? (
                  <div className="flex justify-center p-4">
                    <CircularProgress size={24} />
                  </div>
                ) : buffetList.length > 0 ? (
                  <MenuList>
                    {buffetList.map((buffet: BuffetCategory) => (
                      <MenuItem
                        key={buffet.id}
                        onClick={() => handleBuffetSelect(buffet)}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50"
                      >
                        <Image
                          src={
                            buffet.image_url ||
                            "/images/buffet/food-delivery.webp"
                          }
                          width={32}
                          height={32}
                          alt={buffet.name.en}
                          className="w-8 h-8 object-cover rounded"
                        />
                        <Typography variant="body1" className="font-medium">
                          {buffet.name.en} - {buffet.name.ar}
                        </Typography>
                      </MenuItem>
                    ))}
                  </MenuList>
                ) : (
                  <div className="p-4 text-center text-primary">
                    {dict.buffet.no_results}
                  </div>
                )}
              </Paper>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuffetList;
