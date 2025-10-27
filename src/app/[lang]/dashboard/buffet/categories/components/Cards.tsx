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
  DialogTitle,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  TextField,
  Typography,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
const Cards = ({ dict, lang }: { dict: any; lang: string }) => {
  // include mutate so we can refresh the list after delete
  const { data: buffets } = useIndex("buffet");
  const { data: Categories, isLoading, mutate } = useIndex("buffet-categories");
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCategory, setselectedCategory] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // snackbar state for friendly feedback
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "info" | "warning";
  } | null>(null);

  const open = Boolean(anchorEl);

  // Open menu and set the id we are acting on
  const handleOpenMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    selectedCategory: number
  ) => {
    setAnchorEl(event.currentTarget);
    setselectedCategory(selectedCategory);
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
    setselectedCategory(null);
  };

  const handleEdit = () => {
    if (!selectedCategory) return;
    handleCloseMenu();
    router.push(`categories/edit/${selectedCategory}`);
  };

  // Confirmed deletion
  const handleConfirmDelete = async () => {
    if (!selectedCategory) {
      console.warn("No selectedCategory when confirming delete");
      setConfirmOpen(false);
      return;
    }

    try {
      console.log("Deleting categories id:", selectedCategory);
      await destroy("buffet-categories", [selectedCategory]);

      // refresh SWR data (mutate)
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
      setselectedCategory(null);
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

      {/* list */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-5">
        {Array.isArray(Categories?.data) && Categories.data.length > 0 ? (
          Categories.data.map((Categories: any) => (
            <Card
              key={Categories.id}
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
              <div className="flex items-center justify-end mt-2 mx-2">
                <IconButton
                  onClick={(e) => handleOpenMenu(e, Categories.id)}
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
              </div>

              <CardContent>
                <div className="flex flex-col space-y-2 justify-center items-center">
                  {Categories.icon_url ? (
                    <Image
                      width={100}
                      height={100}
                      src={Categories.icon_url}
                      alt={Categories.title?.en || "Category"}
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
                  <h1 className="text-start">{Categories.title[lang]}</h1>
                </div>
              </CardContent>

              <CardContent>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <div>
                    <Link
                      href={`/${lang}/dashboard/buffet/categories/${Categories.id}`}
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
                  <div></div>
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
