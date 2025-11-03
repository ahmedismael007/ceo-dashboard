"use client";

import CardsLoading from "@/components/CardsLoading";
import { destroy, useIndex } from "@/lib/api/apiService";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Button,
  Pagination,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
interface BuffetCardsProps {
  data: any;
  pagination: string;
}
const BuffetCards = ({ dict, lang }: { dict: any; lang: string }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    res: buffets,
    isLoading,
    mutate,
  } = useIndex("buffet", {
    page: currentPage,
    per_page: 10,
  });

  const buffetList = buffets?.data?.data || [];
  const pagination = buffets?.data?.pagination;

  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedBuffet, setSelectedBuffet] = useState<number | null>(null);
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
    buffetId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedBuffet(buffetId);
  };

  // Close menu but keep selectedBuffet (so dialog still knows which id)
  const handleCloseMenu = () => {
    setAnchorEl(null);
    // DO NOT clear selectedBuffet here so dialog has the id
  };

  // Called when user clicks "Delete" in the Menu
  const handleDeleteClick = () => {
    // keep selectedBuffet intact, close the menu UI and open dialog
    handleCloseMenu();
    setConfirmOpen(true);
  };

  // Cancel dialog: close dialog and clear selectedBuffet
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedBuffet(null);
  };

  const handleEdit = () => {
    if (!selectedBuffet) return;
    handleCloseMenu();
    router.push(`buffet/edit/${selectedBuffet}`);
  };

  // Confirmed deletion
  const handleConfirmDelete = async () => {
    if (!selectedBuffet) {
      setConfirmOpen(false);
      return;
    }

    try {
      console.log("Deleting buffet with id:", selectedBuffet);
      await destroy("buffet", [selectedBuffet]);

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
      setSelectedBuffet(null);
    }
  };

  if (isLoading) return <CardsLoading />;

  return (
    <div className="mx-auto container mt-10">
      {/* list */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 md:grid-cols-5">
        {/* {Array.isArray(buffets?.data) && buffets.data.length > 0 ? ( */}
        {buffetList.length > 0 ? (
          buffetList.map((buffet: any) => (
            <Card
              key={buffet.id}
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
                  onClick={(e) => handleOpenMenu(e, buffet.id)}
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
                  <MoreVertIcon className="text-primary" />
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
                  <Image
                    src="/images/buffet/banquet.png"
                    alt=""
                    width={50}
                    height={50}
                  />
                  <h1 className="text-start">{buffet.name[lang]}</h1>
                </div>
              </CardContent>

              <CardContent>
                <div className="flex gap-3 justify-between items-center mb-2">
                  <div>
                    <Link
                      href={`/${lang}/dashboard/buffet/buffet/${buffet.id}`}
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
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Typography
            color="text.secondary"
            className="mt-6 flex items-center justify-center col-span-5 flex-col"
          >
            <Image
              src="/images/empty.svg"
              width={350}
              height={350}
              alt="category"
              className="text-primary"
            />
            <h1 className="text-primary text-3xl font-bold">
              {" "}
              {dict.buffet.no_buffet}
            </h1>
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
      <div className="flex items-center justify-center">
        <Pagination
          count={pagination?.last_page}
          page={currentPage}
          onChange={(_, page) => setCurrentPage(page)}
          color="primary"
        />
      </div>

      {/* snackbar */}
    </div>
  );
};

export default BuffetCards;
