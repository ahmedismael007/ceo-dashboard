"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { show, useIndex } from "@/lib/api/apiService";
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Button,
  Chip,
  Alert,
} from "@mui/material";
import Image from "next/image";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const CardDetails = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const router = useRouter();
  const [category, setCategory] = useState<any>(null);
  const [buffet, setBuffet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { data: items } = useIndex("buffet-items", {
    buffet_category_id: id,
  } as any);
  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch category data
        const categoryResponse = await show("buffet-categories", id as string);
        const categoryData: any = categoryResponse.data || categoryResponse.res;

        if (!categoryData) {
          throw new Error("Category not found");
        }

        setCategory(categoryData);

        if (categoryData?.buffet_id) {
          try {
            const buffetResponse = await show(
              "buffet",
              categoryData.buffet_id.toString()
            );
            const buffetData = buffetResponse.data || buffetResponse.res;
            setBuffet(buffetData);
          } catch (buffetError) {
            // Continue without buffet data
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

  if (loading) {
    return (
      <Box className="flex justify-center items-center h-screen">
        <CircularProgress />
        <Typography className="ml-3">جاري تحميل تفاصيل التصنيف...</Typography>
      </Box>
    );
  }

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
  return (
    <Box className="container mx-auto mt-8 p-4">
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
            {/* Category Title */}
            <Typography variant="h4" component="h1" className="mb-4 font-bold">
              {category?.title[lang]}
            </Typography>

            {/* Category Description */}
            <Typography
              variant="body1"
              color="text.secondary"
              className="mb-4 text-lg"
            >
              {category?.description?.[lang] ||
                category?.description?.en ||
                dict?.buffet?.no_description ||
                ""}
            </Typography>

            {/* Additional Info */}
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
            sx={{
              direction: lang === "ar" ? "rtl" : "ltr",
            }}
          >
            <Image
              src={category?.icon_url || "/images/buffet/menu.png"}
              alt={category?.title?.[lang] || "Category"}
              width={160}
              height={160}
              className={` rounded-2xl  ${
                lang === "ar" ? "ml-auto" : "mr-auto"
              }`}
            />
          </Box>
        </CardContent>
      </Card>

      {/* Buffet Information */}
      {buffet ? (
        <Card sx={{ borderRadius: 4, p: 3, mb: 4 }}>
          <CardContent>
            <Typography variant="h5" className=" pb-2 text-start font-bold">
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
                  <Typography variant="body2">
                    {new Date(buffet.created_at).toLocaleDateString("ar-EG")}
                  </Typography>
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

      <div>
        {Array.isArray(items?.data) && items.data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {items.data
              .filter((cat: any) => cat.buffet_category_id === category.id)
              .map((item: any) => (
                <Card
                  key={item.id}
                  sx={{ borderRadius: 4, p: 2, height: "100%" }}
                >
                  <CardContent className="flex flex-col items-center">
                    <Image
                      src={item.image_url || "/images/buffet/item.png"}
                      alt={item.name[lang] || "Item"}
                      width={120}
                      height={120}
                      className="rounded-xl mb-4"
                    />
                    <Typography
                      variant="h6"
                      component="h2"
                      className="text-center font-bold"
                    >
                      {item.name[lang]}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
          </div>
        ) : (
          <Alert severity="info">{dict.buffet.no_items}</Alert>
        )}
      </div>
    </Box>
  );
};
export default CardDetails;
