"use client";
import React, { useState } from "react";
import AppsIcon from "@mui/icons-material/Apps";
import {
  IconButton,
  Paper,
  Typography,
  ClickAwayListener,
} from "@mui/material";
import getRoutes from "@/navigation/routes";
import { Box } from "@mui/system";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AppGrid = ({ dict, lang }: { dict: any; lang: string }) => {
  const [open, setOpen] = useState(false);
  const routes = getRoutes(dict);
  const pathname = usePathname();

  const handleToggle = () => setOpen((prev) => !prev);
  const handleClose = () => setOpen(false);

  const isActive = (path: string) => pathname.includes(path);

  return (
    <ClickAwayListener onClickAway={handleClose}>
      <Box className="relative inline-block">
        <IconButton onClick={handleToggle}>
          <AppsIcon sx={{ color: "white" }} />
        </IconButton>

        {open && (
          <Box className="absolute top-full start-0 z-50 w-max pt-2 ps-2">
            <Paper className="grid md:grid-cols-3 gap-3 p-3">
              {routes.map((route, idx) => (
                <Link href={`/${lang}/dashboard/${route.path}`} key={idx}>
                  <Box
                    className={`flex flex-col items-center gap-3 p-3 cursor-pointer rounded hover:outline-gray-500 hover:outline ${
                      isActive(route.path as string)
                        ? "border border-gray-500"
                        : ""
                    }`}
                  >
                    {route.icon}
                    <Typography sx={{ fontSize: "small" }}>
                      {route.title}
                    </Typography>
                  </Box>
                </Link>
              ))}
            </Paper>
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  );
};

export default AppGrid;
