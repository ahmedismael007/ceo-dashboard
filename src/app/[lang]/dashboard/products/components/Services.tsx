"use client";

import { Card, CardContent } from "@mui/material";
import React from "react";
import { useRouter } from "next/navigation";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import GridViewIcon from "@mui/icons-material/GridView";

interface ServicesProps {
  dict: any;
  lang: string;
  basePath?: string;
}

const Services = ({ dict, lang, basePath = "products" }: ServicesProps) => {
  const router = useRouter();
  const globalPath = `/${lang}/dashboard/${basePath}`;

  const cards = [
    {
      title: dict.products.categories,
      icon: (
        <GridViewIcon
          sx={{ width: "100px", height: "100px" }}
          className="text-primary"
        />
      ),
      description: dict.products.description_cat,
      path: `${globalPath}/categories`,
    },
    {
      title: dict.products.services,
      icon: (
        <ShoppingBagIcon
          sx={{ width: "100px", height: "100px" }}
          className="text-primary"
        />
      ),
      description: dict.products.description_pro,
      path: `${globalPath}/products-services`,
    },
  ];

  return (
    <div className="container mx-auto mt-20 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {cards.map((card, index) => (
          <Card
            key={index}
            onClick={() => router.push(card.path)}
            className="rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
          >
            <CardContent className="bg-white rounded-2xl text-primary p-8 flex flex-col items-center justify-center text-center transform hover:-translate-y-1 transition-transform duration-300">
              <div className="mb-4">{card.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{card.title}</h2>
              <p className="text-sm text-gray-600">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Services;
