/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  Modal,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";

export const categories = [
  {
    id: 1,
    name: "Fruits",
    img: "/images/buffet/food.png",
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
    ],
  },
  {
    id: 2,
    name: "Vegetables",
    img: "/images/buffet/vegetable.png",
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
    img: "/images/buffet/coffee.png",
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
    img: "/images/buffet/canned-food.png",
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
    img: "/images/buffet/croissant.png",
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

const BuffetCategoryPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleOpen = (item: any) => setSelectedItem(item);
  const handleClose = () => setSelectedItem(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto mt-8 mb-12 px-4">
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
      {/* Header */}
      <Box display="flex" alignItems="center" gap={2} mb={4}>
        {loading ? (
          <>
            <Skeleton variant="circular" width={60} height={60} />
            <Skeleton variant="text" width={150} height={30} />
          </>
        ) : (
          <>
            <Image
              src={category.img}
              alt={category.name}
              width={60}
              height={60}
              className=""
            />
            <Typography variant="h4" fontWeight={700}>
              {category.name}
            </Typography>
          </>
        )}
      </Box>

      <>
        <div className="grid lg:grid-cols-5 gap-4 md:grid-cols-4 sm:grid-cols-3 grid-cols-2">
          {(loading ? Array.from({ length: 20 }) : category.items).map(
            (item: any, index: number) => (
              <Card
                key={index}
                onClick={() => !loading && handleOpen(item)}
                sx={{
                  borderRadius: 4,
                  boxShadow: 2,
                  "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
                  transition: "0.3s ease",
                  cursor: loading ? "default" : "pointer",
                  width: "100%",
                }}
              >
                <CardContent>
                  <div className="flex items-center justify-between gap-12">
                    {loading ? (
                      <>
                        <Skeleton variant="circular" width={20} height={20} />
                        <Skeleton variant="rounded" width={60} height={30} />
                      </>
                    ) : (
                      <>
                        {/* Status */}
                        <div className="flex items-center mb-3 gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              item.status === "active"
                                ? "bg-green-500"
                                : "bg-red-500"
                            }`}
                          ></div>
                        </div>

                        {/* Fancy Type Label */}
                        <div
                          className={`relative px-6 py-1.5 text-sm font-bold  tracking-widest overflow-hidden rounded-md ${
                            item.type === "vip"
                              ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.5)] border border-yellow-500"
                              : "bg-gray-400 text-gray-800 shadow-inner"
                          }`}
                        >
                          <span className="relative z-10">{item.type}</span>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>

                <CardContent>
                  {loading ? (
                    <>
                      <Skeleton variant="rectangular" height={120} />
                      <Skeleton variant="text" width={100} height={25} />
                      <Skeleton variant="text" width={60} height={20} />
                    </>
                  ) : (
                    <div className="flex items-center justify-center gap-16">
                      <Image
                        src={category.img}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="rounded-xl"
                      />

                      <div className="flex flex-col gap-1">
                        <Typography variant="h6" fontWeight={600}>
                          {item.name}
                        </Typography>
                        <Typography color="text.secondary">
                          ${item.price.toFixed(2)}
                        </Typography>
                      </div>
                    </div>
                  )}
                </CardContent>

                {!loading && (
                  <CardContent>
                    <div className="flex">
                      <Typography color="text.secondary">Available:</Typography>
                      <Typography color="text.primary" sx={{ ml: 0.5 }}>
                        {item.startTime} - {item.endTime}
                      </Typography>
                    </div>
                  </CardContent>
                )}
              </Card>
            )
          )}
        </div>

        <Modal open={!!selectedItem} onClose={handleClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              bgcolor: "background.paper",
              borderRadius: 4,
              boxShadow: 24,
              p: 4,
              width: "90%",
              maxWidth: 500,
              backdropFilter: "blur(6px)",
            }}
          >
            <div className="flex justify-between items-center mb-3">
              <Typography variant="h6" fontWeight={700}>
                {selectedItem?.name}
              </Typography>
              <IconButton onClick={handleClose}>
                <CloseIcon />
              </IconButton>
            </div>

            <div className="flex flex-col items-center gap-4">
              <Image
                src="/food.png"
                alt={selectedItem?.name}
                width={150}
                height={150}
                className="rounded-2xl shadow-lg"
              />

              <Typography color="text.secondary">
                Price: ${selectedItem?.price?.toFixed(2)}
              </Typography>
              <Typography color="text.secondary">
                Available: {selectedItem?.startTime} - {selectedItem?.endTime}
              </Typography>

              <div className="flex items-center justify-center">
                <Button variant="contained" color="primary">
                  Order
                </Button>
              </div>
            </div>
          </Box>
        </Modal>
      </>

      {/* Back Link */}
      <Box sx={{ mt: 10, textAlign: "start" }}>
        <Link
          href="/buffetCategory"
          className=" rounded-2xl bg-[var(--color-primary)] p-2 text-white font-medium text-lg"
        >
          ← Back to Categories
        </Link>
      </Box>
    </div>
  );
};

export default BuffetCategoryPage;
