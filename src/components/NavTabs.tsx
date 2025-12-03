"use client";

import React from "react";
import { Tabs, Tab } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import SecondaryNavTabs from "./SecondaryNavTabs";
import { lime, yellow } from "@mui/material/colors";
import { Box } from "@mui/system";

interface NavTabsProps {
  tabs: {
    title: string;
    path: string;
    icon: any;
    children?: any;
  }[];
  lang: string;
}

const NavTabs: React.FC<NavTabsProps> = ({ tabs, lang }) => {
  const pathname = usePathname();
  const router = useRouter();

  const currentTab = tabs.findIndex((tab) =>
    pathname.startsWith(`/${lang}/dashboard/${tab.path}`)
  );

  const handleChange = (_: React.SyntheticEvent, newValue: number) => {
    router.push(`/${lang}/dashboard/${tabs[newValue].path}`);
  };

  return (
    <>
      <Box sx={{ px: 5 }}>
        <Tabs
          value={currentTab >= 0 ? currentTab : false}
          onChange={handleChange}
          variant="scrollable"
          scrollButtons={"auto"}
          allowScrollButtonsMobile
          sx={{
            "& .MuiTabs-scrollButtons.Mui-disabled": {
              width: 0,
              display: "none",
            },
          }}
        >
          {tabs.map((tab, idx) => (
            <Tab
              key={idx}
              label={tab.title}
              icon={tab.icon}
              iconPosition="start"
              sx={(theme) => ({
                color: "text.secondary",
                "&:hover": {
                  color: "primary.main",
                },
                "&.Mui-selected": {
                  color: "primary.main",
                },
                "& .MuiTabs-scrollButtons.Mui-disabled": {
                  width: 0,
                  display: "none",
                },
              })}
            />
          ))}
        </Tabs>
      </Box>
      {currentTab >= 0 && tabs[currentTab]?.children && (
        <SecondaryNavTabs tabs={tabs[currentTab].children} lang={lang} />
      )}
    </>
  );
};

export default NavTabs;
