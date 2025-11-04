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
  const [buffet, setBuffet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedItems, setselectedItems] = useState<number | null>(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const open = Boolean(anchorEl);
  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "info" | "warning";
  } | null>(null);

  const handleOpenMenu = (
    event: React.MouseEvent<HTMLButtonElement>,
    buffetId: number
  ) => {
    setAnchorEl(event.currentTarget);
    setselectedItems(buffetId);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
    // DO NOT clear selectedBuffet here so dialog has the id
  };

  const handleDeleteClick = (id: any) => {
    // keep selectedBuffet intact, close the menu UI and open dialog
    handleCloseMenu();
    setConfirmOpen(true);
  };
  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setselectedItems(null);
  };
  const handleEdit = (id: any) => {
    if (!selectedItems) return;
    handleCloseMenu();
    router.push(`/${lang}/dashboard/buffet/products/edit/${selectedItems}`);
  };
  const handleConfirmDelete = async () => {
    if (!selectedItems) {
      setConfirmOpen(false);
      return;
    }

    try {
      await destroy("buffet-items", [selectedItems]);

      setSnackbar({ message: "تم حذف البوفيه بنجاح ✅", severity: "success" });
    } catch (err: any) {
      setSnackbar({
        message: err?.response?.data?.message || "حدث خطأ أثناء الحذف ❌",
        severity: "error",
      });
    } finally {
      setConfirmOpen(false);
      setselectedItems(null);
    }
  };

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        setError(null);

        // ✅ Fetch category with its related buffet_items
        const { res: categoryResponse } = await show(
          "buffet-categories",
          id as string
        );
        const categoryData: any = categoryResponse.data || categoryResponse.res;

        setCategory(categoryData);

        // ✅ Optionally fetch buffet info
        if (categoryData?.buffet_id) {
          try {
            const buffetResponse = await show(
              "buffet",
              categoryData.buffet_id.toString()
            );
            const buffetData = buffetResponse.data || buffetResponse.res;
            setBuffet(buffetData);
          } catch {
            // Buffet info optional
          }
        }
      } catch (err: any) {
        if (err.response?.status === 404) {
          setError("التصنيف غير موجود");
        } else {
          setError("فشل في تحميل تفاصيل التصنيف");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCategoryData();
  }, [id]);

  // ⚠️ No category found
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

        <Alert severity="warning">لم يتم العثور على هذا التصنيف</Alert>
      </Box>
    );
  }

  const isRTL = lang === "ar";
  const buffetItems = category.buffet_items || [];

  return (
    <Box className="container mx-auto mt-8 ">
      {/* Category Details */}
      <Card
        sx={{
          borderRadius: 4,
          p: 3,
          mb: 4,
          direction: isRTL ? "rtl" : "ltr",
        }}
      >
        <CardContent className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Text Section */}
          <div
            className={`flex-1 ${
              isRTL ? "text-end md:text-end" : "text-start md:text-start"
            }`}
          >
            <Typography
              variant="h4"
              component="h1"
              className={`mb-4 font-bold ${`isRTL ? " text-right" : " flex  text-start justify-end`}`}
            >
              {category?.title[lang]}
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              className={`mb-4 text-lg${
                isRTL ? " text-right" : " flex  justify-end"
              }`}
            >
              {category?.description?.[lang] ||
                category?.description?.en ||
                dict?.buffet?.no_description ||
                ""}
            </Typography>

            <Box className="flex flex-wrap gap-2 mt-3 justify-end">
              {category?.created_at && (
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

          {/* Image Section */}
          <Box
            className={`flex-shrink-0 ${
              lang === "ar" ? "text-end md:ml-6" : "text-start md:mr-6"
            }`}
          >
            <Image
              src={category?.icon_url || "/images/buffet/menu.png"}
              alt={category?.title?.[lang] || "Category"}
              width={160}
              height={160}
              className="rounded-2xl"
            />
          </Box>
        </CardContent>
      </Card>

      {/* Buffet Information */}
      {buffet ? (
        <Card sx={{ borderRadius: 4, p: 3, mb: 4 }}>
          <CardContent>
            <Typography variant="h5" className="pb-2 text-start font-bold">
              {dict.buffet.buffet_info_b}
            </Typography>

            <Box className="space-y-3 text-end">
              <Box className="flex justify-between items-center">
                <Typography variant="body2" color="text.secondary">
                  {dict.buffet.buffet_name_}
                </Typography>
                <Typography variant="body1" className="font-medium">
                  {buffet.name[lang] || "بدون اسم"}
                </Typography>
              </Box>
              {buffet.created_at && (
                <Box className="flex justify-between items-center">
                  <Typography variant="body2" color="text.secondary">
                    {dict.buffet.created_at}
                  </Typography>
                  <Box className="flex flex-wrap gap-2 mt-3 justify-end">
                    {category?.created_at && (
                      <Chip
                        label={`${dict.buffet.created_at} ${new Date(
                          category.created_at
                        ).toLocaleDateString(
                          lang === "ar" ? "ar-EG" : "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}`}
                        variant="outlined"
                      />
                    )}
                  </Box>
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>
      ) : category.buffet_id ? (
        <Alert severity="info" className="mb-4">
          {dict.buffet.no_buffet_info}
        </Alert>
      ) : null}

      <div className="flex items-center justify-center">
        <h1 className="font-bold mb-4 mt-6 text-2xl text-primary text-start">
          {dict.buffet.buffet_product}
        </h1>
      </div>
      {/* Buffet Items Section */}

      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {buffetItems.length > 0 ? (
          buffetItems.map((item: any) => (
            <Card
              key={item.id}
              sx={{
                borderRadius: 1,
                "&:hover": { boxShadow: 6 },
                transition: "all 0.2s ease",
                cursor: "pointer",
                width: "100%",
                height: "90%",
              }}
            >
              {/* Header Actions */}
              <div className="flex items-center justify-between mt-2 mx-2">
                <div className="flex items-center justify-between mt-2 mx-2">
                  {item.type?.toLowerCase() === "vip" && (
                    <div
                      className="relative px-6 py-1.5 text-sm font-bold tracking-widest overflow-hidden rounded-md 
                              bg-gradient-to-r from-gray-900 via-black to-gray-800 text-yellow-400 
                              shadow-[0_0_15px_rgba(255,215,0,0.5)] border border-yellow-500"
                    >
                      <span>{item.type.toUpperCase()}</span>
                    </div>
                  )}
                </div>
                <IconButton
                  onClick={(e) => handleOpenMenu(e, item.id)}
                  sx={{
                    backgroundColor: "gray.300",
                    width: 28,
                    height: 28,
                    "&:hover": { backgroundColor: "gray.400" },
                  }}
                  aria-controls={open ? "category-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={open ? "true" : undefined}
                >
                  <MoreVertIcon className="text-primary" />
                </IconButton>

                <Menu
                  id="category-menu"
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
                  <MenuItem
                    onClick={() => handleDeleteClick(item.id)}
                    sx={{ color: "red" }}
                  >
                    {dict.buffet.Delete_}
                  </MenuItem>
                  <MenuItem onClick={() => handleEdit(item.id)}>
                    {dict.buffet.Edit}
                  </MenuItem>
                </Menu>
              </div>
              <CardContent>
                <div className="flex  gap-4 space-y-2 justify-between items-center">
                  <div className="flex flex-col items-start">
                    <h1 className="text-start font-bold">{item.name[lang]}</h1>
                    <div>{item.price}</div>
                  </div>
                  {item.image_url ? (
                    <Image
                      width={100}
                      height={100}
                      src={item.image_url}
                      alt={item.name?.en || "Category"}
                      className="w-16 h-16 object-cover rounded-full mb-3 border"
                    />
                  ) : (
                    <Image
                      width={100}
                      height={100}
                      src="/images/buffet/restaurant.png"
                      alt={"category"}
                      className="w-16 h-16 object-cover rounded-full mb-1"
                    />
                  )}
                </div>
              </CardContent>
              <CardContent>
                <div className="flex justify-between items-center gap-4 mb-2">
                  <div>
                    <Link
                      href={`/${lang}/dashboard/buffet/products/${item.id}`}
                    >
                      <IconButton color="primary">
                        <RemoveRedEyeIcon />
                      </IconButton>
                    </Link>
                  </div>
                  <div
                    className={`flex gap-2 items-center text-start ${
                      lang === "ar" ? "flex-row-reverse" : ""
                    }`}
                    dir={lang === "ar" ? "rtl" : "ltr"}
                  >
                    <span>
                      {item.from
                        ? new Date(item.from).toLocaleTimeString(lang, {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "--"}
                    </span>

                    <span className="text-gray-500 mx-1">–</span>

                    <span>
                      {item.to
                        ? new Date(item.to).toLocaleTimeString(lang, {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: true,
                          })
                        : "--"}
                    </span>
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
              alt="category"
              className="text-primary"
            />
            <p className="text-primary text-3xl font-bold">
              {dict.buffet.buffet_no_items}
            </p>
          </div>
        )}
      </div>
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
