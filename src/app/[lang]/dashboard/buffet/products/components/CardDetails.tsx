"use client";

import { show } from "@/lib/api/apiService";
import {
  Button,
  CircularProgress,
  TextareaAutosize,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const BuffetDetails = ({ dict, lang }: { dict: any; lang: string }) => {
  const router = useRouter();
  const { id } = useParams();
  const [buffet, setBuffet] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<any>(null);

  useEffect(() => {
    const fetchBuffet = async () => {
      try {
        const { data: buffetData } = await show(`buffet-items`, id as string);
        setBuffet(buffetData);

        if (buffetData.buffet_category_id) {
          const { data: categoryData } = await show(
            `buffet-categories`,
            buffetData.buffet_category_id
          );
          setCategory(categoryData);
        }
      } catch (err) {
        console.error("Failed to load buffet:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchBuffet();
  }, [id]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );

  if (!buffet)
    return (
      <Typography align="center" sx={{ mt: 5 }}>
        {dict?.buffet?.not_found || "لم يتم العثور على البوفيه"}
      </Typography>
    );

  return (
    <div className="flex flex-col justify-between gap-3 mt-8 rounded-3xl border border-gray-200">
      <div className="mt-7 ml-7 flex gap-8 items-center">
        <Image
          src={buffet.image_url || "/images/buffet/food-delivery.webp"}
          width={250}
          height={250}
          alt={buffet.name[lang] || "default"}
          className="rounded-3xl"
        />
        {/* Name */}
        <div className="flex flex-col space-y-5">
          <h1 className="font-bold text-2xl">
            {dict.buffet.buffet_item_name} : {buffet.name[lang]}
          </h1>
          {/* Description */}
          <p className="text-gray-600">
            {dict.buffet.buffet_item_desc} : {buffet.description[lang]}
          </p>
          {/* Price */}
          <p className="text-gray-600">
            {dict.buffet.buffet_item_price} : {buffet.price}
          </p>
          {/* Category name */}
          <div>
            <h1>
              {dict.buffet.Category_name} :{" "}
              {category ? category.title[lang] : dict.buffet.no_category}
            </h1>
          </div>
          <div className="flex items-center mb-3  gap-2">
            <span>{dict.buffet.buffet_status_product} :</span>
            {/* Status dot */}
            <div
              className={`w-3 h-3 rounded-full ${
                buffet.is_active ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>

            {/* Status text */}
            <span className="text-sm font-medium text-gray-700">
              {buffet.is_active
                ? dict.buffet.buffet_active || "نشط"
                : dict.buffet.buffet_inActive || "غير نشط"}
            </span>
          </div>
          <div className="flex items-center   gap-5 mb-3 ">
            <span>{dict.buffet.buffet_pervilage}</span>
            <div className="flex items-center justify-between  ">
              <div
                className={`relative px-6 py-1.5 text-sm font-bold tracking-widest overflow-hidden rounded-md
                    ${
                      buffet.type?.toLowerCase() === "vip"
                        ? "bg-gradient-to-r from-gray-900 via-black to-gray-800 text-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.5)] border border-yellow-500"
                        : "bg-gray-300 text-gray-800 shadow-inner border border-gray-200"
                    }`}
              >
                <span className="relative z-10">
                  {buffet.type ? buffet.type.toUpperCase() : "—"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center w-[50%]">
        <h1 className="text-2xl text-start  ">
          {dict.buffet.buffet_order_note}
        </h1>
      </div>
      <div className="flex flex-col items-center justify-center">
        <TextareaAutosize
          aria-label="minimum height"
          minRows={5}
          placeholder={dict.buffet.buffet_order_note}
          style={{
            width: "60%",
            margin: "auto",
            border: "2px solid #ccc",
            borderRadius: "10px",
            backgroundColor: "#fff",
          }}
        />
      </div>
      <div className=" flex items-center justify-center">
        <Button
          variant="contained"
          sx={{ width: "20%", height: "80%" }}
          className="bg-primary"
        >
          order
        </Button>
      </div>
    </div>
  );
};

export default BuffetDetails;
