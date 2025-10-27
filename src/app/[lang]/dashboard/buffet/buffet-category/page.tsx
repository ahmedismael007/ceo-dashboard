/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Box,
  Card,
  CardContent,
  InputAdornment,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  AccessTime,
  BarChart,
  CheckCircle,
  FilterList,
  Folder,
  Search,
} from "@mui/icons-material";

export const categories = [
  {
    id: 1,
    name: "Fruits",
    img: "/food.png",
    items: [
      {
        id: 1,
        name: "Apple",
        price: 1.5,
        startTime: "09:00 AM",
        endTime: "12:00 PM",
        status: "active",
        type: "vip",
      },
      {
        id: 2,
        name: "Banana",
        price: 1.0,
        startTime: "08:30 AM",
        endTime: "11:00 AM",
        status: "inactive",
        type: "normal",
      },
      {
        id: 3,
        name: "Mango",
        price: 2.2,
        startTime: "10:00 AM",
        endTime: "01:00 PM",
        status: "active",
        type: "normal",
      },
      {
        id: 4,
        name: "Mango",
        price: 2.2,
        startTime: "10:00 AM",
        endTime: "01:00 PM",
        status: "active",
        type: "vip",
      },
      {
        id: 5,
        name: "Mango",
        price: 2.2,
        startTime: "10:00 AM",
        endTime: "01:00 PM",
        status: "active",
        type: "normal",
      },
      {
        id: 20,
        name: "Lemon",
        price: 1.2,
        startTime: "06:30 AM",
        endTime: "09:00 AM",
        status: "active",
        type: "normal",
      },
      {
        id: 17,
        name: "Guava",
        price: 1.6,
        startTime: "07:00 AM",
        endTime: "09:00 AM",
        status: "active",
        type: "normal",
      },
      {
        id: 17,
        name: "Guava",
        price: 1.6,
        startTime: "07:00 AM",
        endTime: "09:00 AM",
        status: "active",
        type: "normal",
      },
    ],
  },
  {
    id: 2,
    name: "Vegetables",
    img: "/vegetable.png",
    items: [
      {
        id: 1,
        name: "Carrot",
        price: 0.9,
        startTime: "07:00 AM",
        endTime: "09:30 AM",
        status: "inactive",
        type: "vip",
      },
      {
        id: 2,
        name: "Broccoli",
        price: 1.4,
        startTime: "09:30 AM",
        endTime: "12:00 PM",
        status: "active",
        type: "normal",
      },
      {
        id: 3,
        name: "Spinach",
        price: 1.1,
        startTime: "08:00 AM",
        endTime: "10:30 AM",
        status: "active",
        type: "vip",
      },
    ],
  },
  {
    id: 3,
    name: "Drinks",
    img: "/coffee.png",
    items: [
      {
        id: 1,
        name: "Coffee",
        price: 3.0,
        startTime: "06:00 AM",
        endTime: "10:00 AM",
        status: "active",
        type: "vip",
      },
      {
        id: 2,
        name: "Orange Juice",
        price: 2.5,
        startTime: "08:00 AM",
        endTime: "11:30 AM",
        status: "inactive",
        type: "vip",
      },
      {
        id: 3,
        name: "Water",
        price: 0.8,
        startTime: "All Day",
        endTime: "—",
        status: "active",
        type: "normal",
      },
    ],
  },
  {
    id: 4,
    name: "Snacks",
    img: "/canned-food.png",
    items: [
      {
        id: 1,
        name: "Chips",
        price: 1.2,
        startTime: "11:00 AM",
        endTime: "03:00 PM",
        status: "active",
        type: "normal",
      },
      {
        id: 2,
        name: "Cookies",
        price: 1.8,
        startTime: "12:00 PM",
        endTime: "04:00 PM",
        status: "inactive",
        type: "normal",
      },
      {
        id: 3,
        name: "Popcorn",
        price: 1.5,
        startTime: "02:00 PM",
        endTime: "05:00 PM",
        status: "active",
        type: "vip",
      },
    ],
  },
  {
    id: 5,
    name: "Bakery",
    img: "/croissant.png",
    items: [
      {
        id: 1,
        name: "Bread",
        price: 1.0,
        startTime: "05:00 AM",
        endTime: "10:00 AM",
        status: "active",
        type: "vip",
      },
      {
        id: 2,
        name: "Croissant",
        price: 2.4,
        startTime: "06:00 AM",
        endTime: "11:00 AM",
        status: "active",
        type: "normal",
      },
      {
        id: 3,
        name: "Muffin",
        price: 2.0,
        startTime: "07:00 AM",
        endTime: "12:00 PM",
        status: "inactive",
        type: "normal",
      },
    ],
  },
];

const projectStats = [
  {
    label: " foods",
    value: 24,
    icon: <Folder className="w-4 h-4 text-blue-600" />,
  },
  {
    label: "delivery ",
    value: 8,
    icon: <AccessTime className="w-4 h-4 text-yellow-600" />,
  },
  {
    label: "Completed ",
    value: 12,
    icon: <CheckCircle className="w-4 h-4 text-green-600" />,
  },
  {
    label: "Pending ",
    value: 4,
    icon: <BarChart className="w-4 h-4 text-purple-600" />,
  },
];

const Page = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between rounded-lg w-full sm:flex-row flex-col">
        <div className="flex items-center">
          {/* Filter Icon */}
          <div className="bg-gray-100 p-2 rounded-full">
            <FilterList className="w-5 h-5" />
          </div>

          {/* Stats */}
          {(loading ? Array.from({ length: 4 }) : projectStats.slice(0)).map(
            (stat: any, index: number) => (
              <div
                key={index}
                className="flex items-center justify-between border-gray-200 bg-white sm:flex-row sm:gap-2 rounded-lg space-x-5 p-1 m-3 border hover:cursor-pointer hover:bg-gray-100 transition-colors "
              >
                {loading ? (
                  <>
                    <div className="flex items-center gap-2 ">
                      <Skeleton variant="circular" width={24} height={24} />
                      <Skeleton variant="text" width={60} height={20} />
                    </div>
                    <Skeleton variant="text" width={30} height={20} />
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      {stat.icon}
                      <span className="text-sm text-gray-700">
                        {stat.label}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {stat.value}
                    </span>
                  </>
                )}
              </div>
            )
          )}
        </div>

        {/* Search Bar */}
        <Box sx={{ position: "relative", m: 3, width: 300 }}>
          {loading ? (
            <Skeleton
              variant="rectangular"
              height={40}
              animation="wave"
              sx={{ borderRadius: 3, width: 300 }}
            />
          ) : (
            <TextField
              id="search"
              placeholder="Search"
              variant="outlined"
              size="small"
              fullWidth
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
              }}
            />
          )}
        </Box>
      </div>
      <div className="grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-8 mb-8">
        {(loading ? Array.from({ length: 5 }) : categories).map(
          (category: any, index: number) => (
            <Link
              key={index}
              href={`/buffetCategory/${loading ? "" : category.id}`}
              style={{ textDecoration: "none" }}
            >
              <Card
                elevation={2}
                sx={{
                  borderRadius: 3,
                  "&:hover": { boxShadow: 6 },
                  transition: "all 0.2s ease",
                }}
              >
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                  {loading ? (
                    <>
                      <Skeleton variant="text" width={120} height={28} />
                      <Skeleton variant="text" width={80} height={20} />
                    </>
                  ) : (
                    <>
                      <div className="">
                        <div className="flex justify-center items-center">
                          <Image
                            className="shrink-0"
                            src={category.img}
                            alt={category.name}
                            width={100}
                            height={100}
                          />
                        </div>
                        <div className="flex items-center gap-2 justify-between">
                          <Typography
                            variant="h6"
                            fontWeight={700}
                            color="text.primary"
                          >
                            {category.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {category.items.length} items
                          </Typography>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </Link>
          )
        )}
      </div>
    </div>
  );
};

export default Page;
