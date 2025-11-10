"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { destroy, show } from "@/lib/api/apiService";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Alert,
  MenuItem,
  Menu,
  IconButton,
  DialogActions,
  Dialog,
  DialogContent,
} from "@mui/material";
import Image from "next/image";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Link from "next/link";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

const CardDetails = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const router = useRouter();
  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const open = Boolean(anchorEl);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "info" | "warning";
  } | null>(null);

  const handleOpenMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    itemId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedItem(itemId);
  };
  const handleCloseMenu = () => setAnchorEl(null);

  const handleDeleteClick = () => {
    handleCloseMenu();
    setConfirmOpen(true);
  };
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedItem(null);
  };
  const handleEdit = () => {
    if (!selectedItem) return;
    handleCloseMenu();
    router.push(
      `/${lang}/dashboard/products/products-services/edit/${selectedItem}`
    );
  };
  const handleConfirmDelete = async () => {
    if (!selectedItem) return;
    try {
      await destroy("services/multi/destroy", [selectedItem]);
      setSnackbar({ message: "تم حذف الخدمة بنجاح ✅", severity: "success" });
      // remove deleted service from list
      setCategory((prev: any) => ({
        ...prev,
        services: prev.services.filter((s: any) => s.id !== selectedItem),
      }));
    } catch (err: any) {
      setSnackbar({
        message: err?.response?.data?.message || "حدث خطأ أثناء الحذف ❌",
        severity: "error",
      });
    } finally {
      setConfirmOpen(false);
      setSelectedItem(null);
    }
  };

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data } = await show("service-categories", id as string);
        setCategory(data);
      } catch (err: any) {
        setError(
          err?.response?.status === 404
            ? "التصنيف غير موجود"
            : "فشل تحميل التصنيف"
        );
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchCategoryData();
  }, [id]);

  if (!category) {
    return (
      <Box className="container mx-auto mt-8 p-4">
        <Button
          onClick={() => router.back()}
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 3 }}
        >
          العودة
        </Button>
        {error ? <Alert severity="warning">{error}</Alert> : null}
      </Box>
    );
  }

  const isRTL = lang === "ar";
  const services = category.services || [];

  return (
    <Box className="container mx-auto mt-8">
      {/* Category Details */}
      <Card
        sx={{ borderRadius: 4, p: 3, mb: 4, direction: isRTL ? "rtl" : "ltr" }}
      >
        <CardContent className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className={`flex-1 ${isRTL ? "text-end" : "text-start"}`}>
            <Typography variant="h4" component="h1" className="mb-4 font-bold">
              {category.name[lang]}
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              className="mb-4 text-lg"
            >
              {category.description?.[lang] ||
                category.description?.en ||
                dict?.buffet?.no_description ||
                ""}
            </Typography>
            <Box className="flex flex-wrap gap-2 mt-3 justify-end">
              {category.created_at && (
                <Chip
                  label={`${dict.buffet.created_at} ${new Date(
                    category.created_at
                  ).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}`}
                  variant="outlined"
                />
              )}
            </Box>
          </div>
          <Box
            className={`flex-shrink-0 ${
              isRTL ? "text-end md:ml-6" : "text-start md:mr-6"
            }`}
          >
            <Image
              src={category.icon_url || "/images/service/application.png"}
              alt={category.name[lang] || "Category"}
              width={160}
              height={160}
              className="rounded-2xl"
            />
          </Box>
        </CardContent>
      </Card>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.length ? (
          services.map((services: any) => (
            <Card
              key={services.id}
              elevation={2}
              sx={{
                boxShadow: 2,
                "&:hover": { boxShadow: 6 },
                transition: "all 0.2s ease",
                cursor: "pointer",
                width: "100%",
                height: "90%",
              }}
            >
              <div className="flex items-center justify-between mt-2 mx-2">
                <div className="flex items-center justify-between mt-2 mx-2">
                  <div className="relative flex items-center gap-2 px-2 py-1.5">
                    {/* Status Dot Only */}
                    <span
                      className={`w-3 h-3 rounded-full ${
                        services.status === "active"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    ></span>
                  </div>
                </div>

                <IconButton
                  onClick={(e) => handleOpenMenu(e, services.id)}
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
                <div className="flex  gap-4 space-y-2 justify-between items-center">
                  <div className="flex flex-col items-start">
                    <h1 className="text-start font-bold">
                      {services.name[lang]}
                    </h1>
                  </div>
                  {services.image_url ? (
                    <Image
                      width={100}
                      height={100}
                      src={services.image_url}
                      alt={services.name?.en || "Category"}
                      className="w-16 h-16 object-cover rounded-full mb-3 border"
                    />
                  ) : (
                    <Image
                      width={100}
                      height={100}
                      src="/images/service/digital-services.png"
                      alt={"service"}
                      className="w-16 h-16 object-cover rounded-xl mb-3"
                    />
                  )}
                </div>
              </CardContent>

              <CardContent>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <div>
                    <Link
                      href={`/${lang}/dashboard/products/products-services/${services.id}`}
                    >
                      <IconButton color="primary">
                        <RemoveRedEyeIcon />
                      </IconButton>
                    </Link>
                  </div>
                  <div>
                    <h1 className="font-semibol text-start ">
                      {dict.products.service_price} : {services.price}
                    </h1>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="mt-6 flex items-center justify-center col-span-5 flex-col">
            <Image
              src="/images/empty.svg"
              width={350}
              height={350}
              alt="no services"
            />
            <p className="text-primary text-3xl font-bold">
              {dict.products.no_services}
            </p>
          </div>
        )}
      </div>

      {/* Confirm Delete Dialog */}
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
    </Box>
  );
};

export default CardDetails;
