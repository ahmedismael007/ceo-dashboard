"use client";
import CardsLoading from "@/components/CardsLoading";
import { useIndex } from "@/lib/api/apiService";
import { getDictionary } from "@/lib/utils/dictionaries";
import { LocaleParams } from "@/types/globals";
import { FilterList, Search } from "@mui/icons-material";
import {
  Box,
  Card,
  CardContent,
  InputAdornment,
  Link,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import Image from "next/image";

const Cards = ({ dict, lang }: { dict: any; lang: string }) => {
  const {
    data: categories,
    isLoading,
    error,
  } = useIndex("buffet/buffet-categories");

  return (
    <div className="mx-auto container mt-10">
      {isLoading ? (
        <>
          <div className="flex items-center gap-2 ">
            <Skeleton variant="circular" width={24} height={24} />
            <Skeleton variant="text" width={60} height={20} />
          </div>
          <Skeleton variant="text" width={30} height={20} />
          <Skeleton
            variant="rectangular"
            height={40}
            animation="wave"
            sx={{ borderRadius: 3, width: 300 }}
          />
        </>
      ) : (
        <div>
          <TextField
            id="search"
            placeholder="Search"
            variant="outlined"
            size="small"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search style={{ color: "#6B7280" }} />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                bgcolor: "background.paper",
              },
              "& input": {
                pl: 0.5,
              },
              width: 300,
            }}
          />
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-5">
            {categories?.map((cat: any) => (
              <Card
                key={cat.id}
                elevation={2}
                sx={{
                  borderRadius: 3,
                  "&:hover": { boxShadow: 6 },
                  transition: "all 0.2s ease",
                }}
              >
                <CardContent>
                  <Typography variant="h5">{cat.title}</Typography>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cards;
