"use client";
import getRoutes from "@/navigation/routes";
import { Box } from "@mui/system";
import { usePathname } from "next/navigation";
import React, { act } from "react";
import NavTabs from "./NavTabs";
import { Typography } from "@mui/material";
import BreadcrumbsNav from "./BreadcrumbsNav";

export default function Header({ dict, lang }: { dict: any; lang: string }) {
  const pathname = usePathname();
  const routes = getRoutes(dict);
  const [activeModule, setActiveModule] = React.useState<any>(undefined);

  React.useEffect(() => {
    const foundActiveModule = routes.find((route) =>
      pathname.includes(route.path as string)
    );
    setActiveModule(foundActiveModule);
  }, [pathname]);

  return (
    <Box
      sx={(theme) => ({
        bgcolor: "background.paper",
      })}
    >
      {activeModule?.categories && (
        <>
          <NavTabs tabs={activeModule.categories} lang={lang} />
        </>
      )}
    </Box>
  );
}
