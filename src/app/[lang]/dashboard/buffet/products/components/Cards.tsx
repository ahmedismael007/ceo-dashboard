"use client";

import CardsLoading from "@/components/CardsLoading";
import { destroy, show, useIndex } from "@/lib/api/apiService";
import { Search } from "@mui/icons-material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Typography,
  Button,
} from "@mui/material";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
const Cards = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const { data: buffetItems, isLoading, mutate } = useIndex("buffet-items");
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedItems, setselectedItems] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "info" | "warning";
  } | null>(null);

  const open = Boolean(anchorEl);

  // Open menu and set the id we are acting on
  const handleOpenMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    selectedItems: number
  ) => {
    setAnchorEl(event.currentTarget);
    setselectedItems(selectedItems);
  };

  // Close menu but keep selectedCategory (so dialog still knows which id)
  const handleCloseMenu = () => {
    setAnchorEl(null);
    // DO NOT clear selectedCategory here so dialog has the id
  };

  // Called when user clicks "Delete" in the Menu
  const handleDeleteClick = () => {
    // keep selectedCategory intact, close the menu UI and open dialog
    handleCloseMenu();
    setConfirmOpen(true);
  };

  // Cancel dialog: close dialog and clear selectedCategory
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setselectedItems(null);
  };

  const handleEdit = () => {
    if (!selectedItems) return;
    handleCloseMenu();
    router.push(`products/edit/${selectedItems}`);
  };

  // Confirmed deletion
  const handleConfirmDelete = async () => {
    if (!selectedItems) {
      console.warn("No selectedCategory when confirming delete");
      setConfirmOpen(false);
      return;
    }

    try {
      await destroy(`buffet-items/${selectedItems}`, []);

      if (typeof mutate === "function") await mutate();

      setSnackbar({ message: "تم حذف البوفيه بنجاح ✅", severity: "success" });
    } catch (err: any) {
      console.error("Delete error:", err);
      setSnackbar({
        message: err?.response?.data?.message || "حدث خطأ أثناء الحذف ❌",
        severity: "error",
      });
    } finally {
      setConfirmOpen(false);
      setselectedItems(null);
    }
  };

  if (isLoading) return <CardsLoading />;

  return (
    <div className="mx-auto container mt-10">
      {/* search */}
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
          "& input": { pl: 0.5 },
          width: 300,
          m: 3,
        }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-5 md:grid-cols-5 gap-5">
        {Array.isArray(buffetItems?.data) && buffetItems.data.length > 0 ? (
          buffetItems.data.map((buffetItems: any) => (
            <Card
              key={buffetItems.id}
              elevation={2}
              sx={{
                borderRadius: 3,
                "&:hover": { boxShadow: 6 },
                transition: "all 0.2s ease",
                cursor: "pointer",
                width: "100%",
                height: "90%",
              }}
            >
              <div className="flex items-center justify-between mt-2 mx-2">
                <div className="flex items-center justify-between mt-2 mx-2">
                  <div
                    className={`relative px-6 py-1.5 text-sm font-bold tracking-widest overflow-hidden rounded-md
                    ${
                      buffetItems.type?.toLowerCase() === "vip"
                        ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.5)] border border-yellow-500"
                        : "bg-gray-300 text-gray-800 shadow-inner border border-gray-200"
                    }`}
                  >
                    <span className="relative z-10">
                      {buffetItems.type ? buffetItems.type.toUpperCase() : "—"}
                    </span>
                  </div>
                </div>

                <IconButton
                  onClick={(e) => handleOpenMenu(e, buffetItems.id)}
                  sx={{
                    backgroundColor: "gray.300",
                    width: 28,
                    height: 28,
                    "&:hover": { backgroundColor: "gray.400" },
                  }}
                  aria-controls={open ? "buffet-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                >
                  <MoreVertIcon sx={{ color: "black" }} />
                </IconButton>

                <Menu
                  id="buffet-menu"
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleCloseMenu}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  PaperProps={{
                    sx: {
                      borderRadius: 2,
                      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
                      mt: 1,
                      minWidth: 150,
                      "& .MuiMenuItem-root": {
                        fontSize: 14,
                        borderRadius: 1,
                        "&:hover": { backgroundColor: "rgba(0,0,0,0.05)" },
                      },
                    },
                  }}
                >
                  <MenuItem onClick={handleDeleteClick} sx={{ color: "red" }}>
                    {dict.buffet.Delete_}
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleEdit();
                      // navigate or open edit modal here
                    }}
                  >
                    {dict.buffet.Edit}
                  </MenuItem>
                </Menu>
                {/* <div className="flex items-center mb-3 gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      buffetItems.is_active === true
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  ></div>
                </div> */}
              </div>

              <CardContent>
                <div className="flex  gap-4 space-y-2 justify-between items-center">
                  <div className="flex flex-col items-start">
                    <h1 className="text-start font-bold">
                      {buffetItems.name[lang]}
                    </h1>
                    <div>{buffetItems.price}</div>
                  </div>
                  {buffetItems.image_url ? (
                    <Image
                      width={100}
                      height={100}
                      src={buffetItems.image_url}
                      alt={buffetItems.name?.en || "Category"}
                      className="w-16 h-16 object-cover rounded-full mb-3 border"
                    />
                  ) : (
                    <Image
                      width={100}
                      height={100}
                      src="/images/buffet/food-delivery.webp"
                      alt={"category"}
                      className="w-16 h-16 object-cover rounded-full mb-3"
                    />
                  )}
                </div>
              </CardContent>

              <CardContent>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <div>
                    <Link
                      href={`/${lang}/dashboard/buffet/products/${buffetItems.id}`}
                    >
                      <RemoveRedEyeIcon
                        sx={{
                          color: "black",
                          backgroundColor: "#E5E7EB",
                          borderRadius: "50%",
                          padding: "6px",
                          fontSize: 28,
                          "&:hover": {
                            backgroundColor: "#E5E9EE",
                            color: "black",
                            transform: "scale(1.1)",
                            transition: "0.2s ease",
                          },
                        }}
                      />
                    </Link>
                  </div>
                  <div
                    className={`flex gap-2 items-center text-start ${
                      lang === "ar" ? "flex-row-reverse" : ""
                    }`}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                  >
                    <span>
                      {buffetItems.from
                        ? new Date(buffetItems.from).toLocaleTimeString(lang, {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "--"}
                    </span>

                    <span className="text-gray-500 mx-1">–</span>

                    <span>
                      {buffetItems.to
                        ? new Date(buffetItems.to).toLocaleTimeString(lang, {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "--"}
                    </span>
                  </div>
                  {/* {buffetsCat?.data &&
                    (() => {
                      const category = buffetsCat.data.find(
                        (cat: any) => cat.id === buffetItems.buffet_category_id
                      );
                      return (
                        <Typography variant="body2" color="text.secondary">
                          {category
                            ? category.title[lang]
                            : dict.buffet.no_category}
                        </Typography>
                      );
                    })()} */}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography color="text.secondary" className="mt-4">
            لا توجد بوفيهات حالياً
          </Typography>
        )}
      </div>

      {/* confirmation dialog */}
      <Dialog
        open={confirmOpen}
        onClose={handleCancelDelete}
        PaperProps={{ sx: { borderRadius: 3, p: 1, minWidth: 360 } }}
      >
        <h1 className=" text-bold text-2xl mt-2 text-start">
          {dict.buffet.ensure_delete}
        </h1>

        <DialogContent>
          <Typography>{dict.buffet.buffet_delete}</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "flex-end", p: 2 }}>
          <Button onClick={handleCancelDelete}>{dict.buffet.cancel}</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmDelete}
          >
            {dict.buffet.Delete_}
          </Button>
        </DialogActions>
      </Dialog>

      {/* snackbar */}
    </div>
  );
};

export default Cards;
