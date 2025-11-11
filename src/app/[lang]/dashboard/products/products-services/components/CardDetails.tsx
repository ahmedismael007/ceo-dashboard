"use client";

import React, { useEffect, useState } from "react";
import { Box, Typography, Chip, Button } from "@mui/material";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { show } from "@/lib/api/apiService";

const CardDetails = ({ dict, lang }: { dict: any; lang: string }) => {
  const { id } = useParams();
  const router = useRouter();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleNavigate = () => {
    router.push(`/${lang}/dashboard/products/views/${id}`);
  };

  useEffect(() => {
    const fetchService = async () => {
      try {
        setLoading(true);
        setError(null);
        const { data } = await show("services/services", id as string);
        setService(data);
      } catch (err: any) {
        setError(
          err?.response?.status === 404
            ? "الخدمة غير موجودة"
            : "فشل تحميل الخدمة"
        );
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchService();
  }, [id]);
  if (!service) {
    return (
      <Box className="container mx-auto mt-8">
        <Typography variant="h4" component="h1" className="mb-4 font-bold">
          {dict?.common?.loading}
        </Typography>
      </Box>
    );
  }
  if (error) return <Typography color="error">{error}</Typography>;
  if (!service) return null;

  const { name, description, slug, price, status, created_at, category } =
    service;

  return (
    <Box className="container mx-auto mt-8 p-3 flex flex-col md:flex-row gap-8">
      {/* Service Image */}
      <Image
        src="/images/service/digital-services.png"
        width={240}
        height={240}
        alt={name[lang] || "service"}
        className="rounded-2xl object-contain"
      />

      {/* Service Details */}
      <Box className="flex flex-col gap-4">
        <Typography variant="h4" className="font-bold">
          {dict.products.service_name} : {name[lang]}
        </Typography>

        <Typography>
          {dict.products.service_desc} : {description?.[lang]}
        </Typography>

        <Typography color="text.secondary">
          {dict.products.service_price} : {price}
        </Typography>

        <Typography>
          {dict.buffet.Category_name} :{" "}
          {category?.name?.[lang] || dict.products.no_category}
        </Typography>

        <Typography>
          {dict.products.slug} : {slug}
        </Typography>

        <Typography>
          {dict.products.views}: {service.views?.length || 0}
        </Typography>

        <Box className="flex items-center gap-2">
          <span>{dict.products.service_status} :</span>
          <div
            className={`w-3 h-3 rounded-full ${
              status === "active" ? "bg-green-500" : "bg-red-500"
            }`}
          ></div>
          <span>
            {status === "active"
              ? dict.buffet.buffet_active
              : dict.buffet.buffet_inActive}
          </span>
        </Box>

        <div className="w-full">
          <Chip
            label={`${dict.buffet.created_at}: ${new Date(
              created_at
            ).toLocaleDateString(lang === "ar" ? "ar-SA" : "en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}`}
            variant="outlined"
            sx={{ fontSize: "17px" }}
          />
        </div>

        <Button
          variant="contained"
          sx={{
            borderRadius: 3,
            width: {
              xs: "100%",
              sm: "75%",
              md: "65%",
              lg: "50%",
            },
          }}
          color="primary"
          onClick={handleNavigate}
        >
          {dict.products.table_views}
        </Button>
      </Box>
    </Box>
  );
};

export default CardDetails;
