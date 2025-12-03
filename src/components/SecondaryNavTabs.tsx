"use client";

import React from "react";
import { Tabs, Tab, Paper, Divider } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { Box } from "@mui/system";

interface NavTabsProps {
  tabs: { title: string; path: string; icon: any }[];
  lang: string;
}

const SecondaryNavTabs: React.FC<NavTabsProps> = ({ tabs, lang }) => {
  const pathname = usePathname();
  const router = useRouter();

  const currentTab = tabs.findIndex((tab) =>
    pathname.startsWith(`/${lang}/dashboard/${tab.path}`)
  );

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    router.push(`/${lang}/dashboard/${tabs[newValue].path}`);
  };

  return (
    <Box sx={{ borderRadius: 0, bgcolor: "background.paper" }}>
      <Divider />
      <Tabs
        value={currentTab >= 0 ? currentTab : false}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons={true}
        allowScrollButtonsMobile
      >
        {tabs.map((tab, idx) => (
          <Tab
            key={idx}
            label={tab.title}
            icon={tab.icon}
            sx={(theme) => ({
              color: "text.secondary",
              "&:hover": { color: "text.primary" },
              "&.Mui-selected": {
                color:
                  theme.palette.mode === "light"
                    ? "primary.main"
                    : "primary.main",
              },
            })}
          />
        ))}
      </Tabs>
    </Box>
  );
};

export default SecondaryNavTabs;
