import { Avatar } from "@mui/material";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import SearchIcon from "@mui/icons-material/Search";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import React from "react";
import ThemeToggleButton from "./ThemeToggleButton";
import { Box } from "@mui/system";

const Navbar = ({ dict, lang }: { dict: any; lang: string }) => {
  const isRTL = dict.metadata.dir === "rtl";

  return (
    <Box
      component="nav"
      className="flex justify-between items-center gap-5"
      sx={{
        px: 3,
        py: 2,
        color: "text.secondary",
      }}
    >
      <Box className="relative rounded-3xl overflow-hidden ring-1 ring-gray-300 ">
        <input
          type="text"
          placeholder={dict.attributes.search}
          className="bg-white text-gray-800 rounded-3xl focus:outline-0 py-2 px-5 w-96"
        />
        <Box
          className={`absolute top-0 py-2 px-4 ${isRTL ? "left-0" : "right-0"}`}
        >
          <SearchIcon sx={{ color: "text.secondary" }} />
        </Box>
      </Box>
      <Box className="flex gap-5 items-center">
        <ThemeToggleButton />
        <NotificationsNoneOutlinedIcon />
        <MailOutlineIcon />
        <div className="flex gap-3 items-center">
          <p>مرحبا، أحمد</p>
          <Avatar src="/static/images/avatar/1.jpg" />
        </div>
      </Box>
    </Box>
  );
};

export default Navbar;
