"use client";
import React from "react";
import getRoutes from "@/navigation/routes";
import { Box } from "@mui/system";
import { usePathname } from "next/navigation";
import { Typography } from "@mui/material";

const ActiveModule = ({ dict, lang }: { dict: any; lang: string }) => {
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
    <Typography variant="h5" sx={{ py: 2, px: 5 }}>
      {activeModule?.title}
    </Typography>
  );
};

export default ActiveModule;
