"use client";
import React from "react";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Avatar, IconButton, Tooltip, Typography } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { Box } from "@mui/system";
import getRoutes from "@/navigation/routes";
import BusinessIcon from "@mui/icons-material/Business";
import api from "@/lib/api/api";
import { useTenant } from "@/context/TenantContext";

const Sidebar = ({ dict, lang }: { dict: any; lang: string }) => {
  const router = useRouter();
  const route = usePathname();
  const services = getRoutes(dict);
  const [sidebarActive, setSidebarActive] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<number>(0);
  const [activeSevice, setActiveService] = React.useState<number>(0);
  const [tenantID, setTenantID] = React.useState("");
  const { tenant, setTenant } = useTenant();

  const toggleSidebar = () => setSidebarActive((prev) => !prev);

  const toggleMenu = (id: number) => {
    openMenu == id ? setOpenMenu(0) : setOpenMenu(id);
  };

  const handleServiceSelection = (id: number) => {
    if (id == activeSevice) {
      toggleSidebar();
      return;
    }

    setActiveService(id);

    const activeService = services.find((service) => service.id == id);

    router.push(`/${lang}/dashboard/${activeService?.path}`);

    if (activeService?.id == 1 || activeService?.id == 3) {
      setSidebarActive(false);
    } else {
      setSidebarActive(true);
    }
  };

  React.useEffect(() => {
    const fetchTenant = async () => {
      if (typeof window !== "undefined") {
        const tenantID = localStorage.getItem("tenant_id");
        setTenantID(tenantID as string);

        const response = await api.get(`tenants/${tenantID}`);
        setTenant(response.data.data);
      }
    };

    const activeService = services.find((service) =>
      route.includes(service.path as string)
    );
    setActiveService(activeService ? (activeService.id as number) : 0);

    fetchTenant();
  }, []);

  return (
    <Box
      sx={(theme) => ({
        bgcolor: "background.paper",
        borderInlineEnd: theme.palette.mode == "light" ? "1px solid" : "none",
        borderColor: "divider",
      })}
      component={"aside"}
      className="flex"
    >
      <Box className="w-15 py-3 flex flex-col justify-between items-center gap-5 h-screen overflow-auto fixed bg-black text-white">
        {/* Toggle Sidebar */}
        <Box display={"flex"} flexDirection={"column"} gap={1}>
          <Image
            src={"/images/logo.webp"}
            alt="Logo"
            width={50}
            height={50}
            className="w-9 h-9"
          />
          <Box onClick={toggleSidebar}>
            <IconButton>
              <MenuIcon
                sx={{ color: "text.primary", ":hover": { color: "white" } }}
              />
            </IconButton>
          </Box>
        </Box>

        {/* Services */}
        <Box className="flex flex-col gap-5">
          {services.map((service: any) => (
            <Box
              key={service.id}
              onClick={() => handleServiceSelection(service.id)}
              sx={{
                cursor: "pointer",
                fontSize: "large",
                color: activeSevice == service.id ? "white" : "text.primary",
                ":hover": { color: "white" },
              }}
            >
              <Tooltip title={service.title}>{service.icon}</Tooltip>
            </Box>
          ))}
        </Box>

        {/* Company */}
        <Link href={`/${lang}/dashboard/account-setting/${tenantID}`}>
          <Avatar
            variant="rounded"
            src={tenant?.logo}
            onClick={() => {
              setActiveService(0);
              setSidebarActive(false);
            }}
          >
            <BusinessIcon sx={{ color: "black" }} />
          </Avatar>
        </Link>
      </Box>

      {/* Left Side */}

      <Box
        className={`min-h-screen h-screen overflow-y-auto text-nowrap overflow-x-hidden scrollbar-none py-3 transition-all duration-200 shrink-0 ms-[60px]  ${
          !sidebarActive ? "w-[0px]" : "w-[300px] px-3"
        }`}
      >
        <Box
          display={"flex"}
          alignItems={"center"}
          gap={1}
          pb={3}
          pt={1}
          paddingInlineStart={1}
          color={"text.secondary"}
          fontSize={"large"}
        >
          {services.find((s) => s.id == activeSevice)?.icon}
          <Typography variant="h6">
            {services.find((s) => s.id == activeSevice)?.title}
          </Typography>
        </Box>

        {services
          .find((service) => service.id == activeSevice)
          ?.categories?.map((c: any) => {
            const hasChildren = c.children && c.children.length > 0;
            const isOpen = c.id == openMenu;

            return (
              <Box
                key={c.id}
                sx={
                  route.includes(c.path)
                    ? {
                        color: "text.secondary",
                      }
                    : {}
                }
                className="grid grid-cols-1 gap-5"
              >
                <Box
                  className="flex items-center justify-between cursor-pointer gap-2 p-2 rounded "
                  onClick={() => (hasChildren ? toggleMenu(c.id) : null)}
                  sx={{
                    bgcolor: route.includes(c.path) ? "secondary.main" : "",
                    ":hover": { color: "text.secondary" },
                  }}
                >
                  {!hasChildren ? (
                    <Link
                      href={`/${lang}/dashboard/${c.path}`}
                      className="flex items-center gap-2 flex-1"
                    >
                      {c.icon}
                      {<p>{c.title}</p>}
                    </Link>
                  ) : (
                    <Box className="flex items-center gap-2 flex-1 ">
                      {c.icon}
                      {<p>{c.title}</p>}
                    </Box>
                  )}

                  {hasChildren &&
                    (isOpen ? (
                      <ExpandLessIcon fontSize="small" />
                    ) : (
                      <ExpandMoreIcon fontSize="small" />
                    ))}
                </Box>

                {/* children */}
                <Box
                  className={`grid transition-all duration-300 overflow-hidden ${
                    isOpen && sidebarActive
                      ? "grid-rows-[1fr] opacity-100 pb-5"
                      : "grid-rows-[0fr] opacity-0 p-0"
                  }`}
                >
                  <Box className="flex flex-col gap-5 overflow-hidden ps-8">
                    {hasChildren &&
                      c.children.map((child: any) => (
                        <Link
                          key={child.id}
                          href={`/${lang}/dashboard/${child.path}`}
                          className={`text-sm hover:text-primary ${
                            route == `/${lang}/dashboard/${child.path}`
                              ? "text-primary"
                              : ""
                          }`}
                        >
                          <Box
                            className="py-1 px-3"
                            sx={
                              route.includes(`/${lang}/dashboard/${child.path}`)
                                ? {
                                    fontWeight: "bold",
                                    color: "text.secondary",
                                  }
                                : {
                                    color: "text.primary",
                                    ":hover": { color: "text.secondary" },
                                  }
                            }
                          >
                            {child.title}
                          </Box>
                        </Link>
                      ))}
                  </Box>
                </Box>
              </Box>
            );
          })}
      </Box>
    </Box>
  );
};

export default Sidebar;
