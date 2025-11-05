"use client";
import React, { Children, useEffect, useState } from "react";
// Icons
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import PersonIcon from "@mui/icons-material/Person";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import CalculateIcon from "@mui/icons-material/Calculate";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ExtensionIcon from "@mui/icons-material/Extension";
import HubIcon from "@mui/icons-material/Hub";
import CodeIcon from "@mui/icons-material/Code";
import ManageHistoryIcon from "@mui/icons-material/ManageHistory";
import Diversity2Icon from "@mui/icons-material/Diversity2";
import CoffeeIcon from "@mui/icons-material/Coffee";
import LanguageIcon from "@mui/icons-material/Language";
import ApartmentIcon from "@mui/icons-material/Apartment";
import Link from "next/link";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FlagIcon from "@mui/icons-material/Flag";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import BadgeIcon from "@mui/icons-material/Badge";
import LocalMallIcon from "@mui/icons-material/LocalMall";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Avatar, IconButton, Tooltip, Typography } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { rtlTheme } from "@/providers/DirectionProvider";

const Sidebar = ({ dict, lang }: { dict: any; lang: string }) => {
  const router = useRouter();
  const route = usePathname();

  const items = [
    {
      id: 1,
      title: dict.sidebar.home,
      icon: <HomeIcon />,
      path: "home",
    },
    {
      id: 2,
      title: dict.sidebar.organizational_structure,
      icon: <Diversity2Icon />,
      path: "organizational-structure",
      categories: [
        {
          id: 2.1,
          title: dict.sidebar.vision,
          icon: <RemoveRedEyeIcon />,
          path: "organizational-structure/vision",
        },
        {
          id: 2.2,
          title: dict.sidebar.goals,
          icon: <FlagIcon />,
          path: "organizational-structure/goals",
        },
        {
          id: 2.3,
          title: dict.sidebar.organization_structure,
          icon: <AccountTreeIcon />,
          path: "organizational-structure/organization-structure",
        },
        {
          id: 2.4,
          title: "الفروع",
          icon: <ApartmentIcon />,
          path: "branches",
        },
      ],
    },
    {
      id: 3,
      title: dict.sidebar.project_management,
      icon: <ManageHistoryIcon />,
      path: "project-management",
      categories: [
        {
          id: 3.1,
          icon: <BadgeIcon />,
          title: dict.sidebar.projects,
          path: "project-management/projects",
        },
        {
          id: 3.2,
          title: "سجل العمليات",
          icon: <AccountTreeIcon />,
          path: "organizational-structure/organization-structure",
        },
      ],
    },
    {
      id: 4,
      title: dict.sidebar.hr,
      icon: <ApartmentIcon />,
      path: "hr",
      categories: [
        {
          id: 4.1,
          title: "التوظيف",
          children: [
            {
              id: 1,
              title: "الوظائف",
              path: "hr/employment/jobs",
            },
            {
              id: 2,
              title: "إعلانات التوظيف",
              path: "hr/employment/recruitment-ads",
            },
            {
              id: 3,
              title: "طلبات التوظيف",
            },
            {
              id: 4,
              title: "مقابلات العمل",
            },
            {
              id: 5,
              title: "عروض العمل",
            },
          ],
        },

        {
          id: 4.2,
          icon: <DashboardIcon />,
          title: dict.sidebar.employees,
          children: [
            {
              id: 1,
              title: dict.sidebar.all_employees,
              path: "hr/employees/all",
            },
            {
              id: 2,
              title: dict.sidebar.add_new_employee,
              path: "hr/employees/add-new-employee",
            },
          ],
        },
        {
          id: 4.3,
          title: "الورديات",
        },
        {
          id: 4.4,
          title: "الحضور والانصراف",
        },
        {
          id: 4.5,
          title: "الإجازات السنوية",
        },
        {
          id: 4.6,
          title: "الأذونات",
        },
        {
          id: 4.7,
          title: "المهام",
        },
        {
          id: 4.8,
          title: "مطالبات الموظفين",
          children: [
            {
              id: 1,
              title: "طلبات الأجازات",
            },
            {
              id: 2,
              title: "طلبات المغادرة",
            },
            {
              id: 3,
              title: "طلبات المنح الدراسية",
            },
          ],
        },
        {
          id: 4.9,
          title: "المهام",
        },
        {
          id: 4.11,
          title: "مؤشرات الأداء",
          children: [
            { id: 1, title: "تصنيفات مؤشرات الأداء" },
            { id: 2, title: "مؤشرات الأداء" },
            { id: 3, title: "تقييمات الموظفين" },
            { id: 4, title: "" },
          ],
        },
      ],
    },
    {
      id: 5,
      title: dict.sidebar.accounting,
      icon: <AccountBalanceIcon />,
      path: "accounting",
      categories: [
        {
          id: 5.1,
          icon: <DashboardIcon />,
          title: dict.sidebar.dashboard,
          path: "accounting/dashboard",
        },
        {
          id: 5.2,
          icon: <AssessmentIcon />,
          title: dict.sidebar.reports,
          path: "accounting/reports",
        },
        {
          id: 5.3,
          icon: <MonetizationOnIcon />,
          title: dict.sidebar.sales,
          path: "sales",
          children: [
            {
              id: 1,
              title: dict.sidebar.quotes,
              path: "accounting/sales/quotes-and-proformas",
            },
            {
              id: 2,
              title: dict.sidebar.invoices,
              path: "accounting/sales/invoices",
            },
            {
              id: 3,
              title: dict.sidebar.customer_payments,
              path: "accounting/sales/customer-payments",
            },
            {
              id: 5,
              title: dict.sidebar.cash_invoice,
              path: "accounting/sales/cash-invoices",
            },
            {
              id: 6,
              title: dict.sidebar.credit_notes,
              path: "accounting/sales/credit-notes",
            },
            {
              id: 7,
              title: dict.sidebar.delivery_notes,
              path: "accounting/sales/delivery-notes",
            },
          ],
        },
        {
          id: 5.4,
          icon: <ShoppingBasketIcon />,
          title: dict.sidebar.purchases,
          path: "purchases",
          children: [
            {
              id: 1,
              title: dict.sidebar.bills,
              path: "accounting/purchases/bills",
            },
            {
              id: 2,
              title: dict.sidebar.supplier_payments,
              path: "accounting/purchases/supplier-payments",
            },
            {
              id: 3,
              title: dict.sidebar.expenses,
              path: "accounting/purchases/expenses",
            },
            {
              id: 4,
              title: dict.sidebar.debit_notes,
              path: "accounting/purchases/debit-notes",
            },
            {
              id: 5,
              title: dict.sidebar.purchase_orders,
              path: "accounting/purchases/purchase-orders",
            },
          ],
        },
        {
          id: 5.5,
          icon: <SupportAgentIcon />,
          title: dict.sidebar.customers_and_suppliers,
          path: "customers",
          children: [
            {
              id: 1,
              title: dict.sidebar.contacts,
              path: "accounting/customers",
            },
          ],
        },
        {
          id: 5.6,
          icon: <PersonIcon />,
          title: dict.sidebar.payroll_and_employees,
          path: "payroll-management",
          children: [
            {
              id: 1,
              title: dict.sidebar.employees,
              path: "accounting/payroll-management/employees",
            },
            {
              id: 2,
              title: dict.sidebar.pay_roll,
              path: "accounting/payroll-management/payroll",
            },
            {
              id: 3,
              title: dict.sidebar.pay_runs,
              path: "accounting/payroll-management/payruns",
            },
            {
              id: 4,
              title: dict.sidebar.payroll_payments,
              path: "accounting/payroll-management/payroll-payments",
            },
          ],
        },
        {
          id: 5.7,
          icon: <MiscellaneousServicesIcon />,
          title: dict.sidebar.products_and_services,
          path: "inventory-management",
          children: [
            {
              id: 1,
              title: dict.sidebar.items,
              path: "accounting/inventory-management/items",
            },
            {
              id: 2,
              title: dict.sidebar.inventory_adjustments,
              path: "accounting/inventory-management/adjustments",
            },
            {
              id: 3,
              title: dict.sidebar.warehouses,
              path: "accounting/inventory-management/warehouses",
            },
          ],
        },
        {
          id: 5.8,
          icon: <CalculateIcon />,
          title: dict.sidebar.for_accountans,
          path: "accountant",
          children: [
            {
              id: 1,
              title: dict.sidebar.manual_journals,
              path: "accounting/accountant/manual-journals",
            },
            {
              id: 2,
              title: dict.sidebar.accounts_charts,
              path: "accounting/accountant/chart-of-accounts",
            },
            {
              id: 3,
              title: dict.sidebar.taxes_rate,
              path: "accounting/accountant/taxes",
            },
          ],
        },
        {
          id: 5.9,
          icon: <AccountBalanceIcon />,
          title: dict.sidebar.bank_accounts,
          path: "accounting/bank-accounts",
        },
        {
          id: 5.11,
          icon: <ExtensionIcon />,
          title: dict.sidebar.fixed_assets,
          path: "accounting/fixed-assets",
        },
        {
          id: 5.12,
          icon: <HubIcon />,
          title: dict.sidebar.cost_centers,
          path: "accounting/cost-centers",
        },
        {
          id: 5.13,
          icon: <CodeIcon />,
          title: dict.sidebar.developers,
          children: [{ id: 1, title: dict.sidebar.api_keys, path: "api-keys" }],
        },
      ],
    },
    {
      id: 6,
      title: dict.sidebar.buffet,
      icon: <CoffeeIcon />,
      path: "buffet",
      categories: [
        { id: 6.1, title: "البوفيه", path: "buffet/buffet" },
        { id: 6.2, title: "الأقسام", path: "buffet/categories" },
        { id: 6.3, title: "المنتجات", path: "buffet/products" },
        { id: 6.4, title: "الطلبات", path: "buffet/orders" },
      ],
    },
    {
      id: 7,
      title: "المنتجات والخدمات",
      icon: <LocalMallIcon />,
      path: "products",
      categories: [
        { id: 7.1, title: "الأقسام" },
        { id: 7.2, title: "المنتجات والخدمات" },
        { id: 7.3, title: " عدد المشاهدات" },
      ],
    },
    {
      id: 8,
      title: dict.sidebar.website_settings,
      path: "website-settings",
      icon: <LanguageIcon />,
      categories: [],
    },
  ];

  const [isClosed, setIsClosed] = useState(false);
  const [openMenu, setOpenMenu] = useState<number>(0);
  const [openItem, setOpenItem] = useState<number>(0);

  const toggleSidebar = () => setIsClosed((prev) => !prev);

  const toggleMenu = (id: number) => {
    openMenu == id ? setOpenMenu(0) : setOpenMenu(id);
  };

  const toggleItem = (id: number) => {
    setOpenItem(id);

    const item = items.find((item) => item.id == id);

    router.push(`/${lang}/dashboard/${item?.path}`);
  };

  useEffect(() => {
    const activeItem = items.find((item) => route.includes(item.path));
    activeItem ? setOpenItem(activeItem.id) : setOpenItem(1);
  }, []);

  return (
    <aside className="flex">
      <div className="w-15 bg-primary py-5 flex flex-col justify-between items-center h-screen fixed">
        {/* Toggle Sidebar */}
        <div
          onClick={toggleSidebar}
          className={`text-white flex justify-center items-center mb-10`}
        >
          <div className="p-3 w-8 h-8 flex justify-center items-center cursor-pointer ">
            <IconButton>
              <MenuIcon className="text-white" />
            </IconButton>
          </div>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-3">
          {items.map((item: any) => (
            <div key={item.id} onClick={() => toggleItem(item.id)}>
              <Tooltip title={item.title}>
                <IconButton>
                  <span
                    className={`${
                      openItem == item.id ? "text-white" : ""
                    } flex items-center justify-center`}
                  >
                    {item.icon}
                  </span>
                </IconButton>
              </Tooltip>
            </div>
          ))}
        </div>

        {/* Company */}
        <Avatar></Avatar>
      </div>
      {openItem == 1 ? (
        <div
          className={`bg-slate-100 min-h-screen h-full overflow-y-auto text-nowrap overflow-x-hidden scrollbar-none py-3 transition-all duration-200 shrink-0 ms-[60px] w-[0px]`}
        ></div>
      ) : (
        <div
          className={`bg-slate-100 min-h-screen h-full overflow-y-auto text-nowrap overflow-x-hidden scrollbar-none py-3 transition-all duration-200 shrink-0 ms-[60px]  ${
            isClosed ? "w-[0px]" : "w-[300px] px-3"
          }`}
        >
          <div className="pb-10 flex items-center gap-5">
            <Image
              src={"/images/logo.webp"}
              alt="logo"
              width={50}
              height={50}
            />
            <Typography
              variant="h5"
              sx={{ color: rtlTheme.palette.primary.main }}
            >
              {items.find((item) => item.id == openItem)?.title}
            </Typography>
          </div>
          {items
            .find((item) => item.id == openItem)
            ?.categories?.map((c: any) => {
              const hasChildren = c.children && c.children.length > 0;
              const isOpen = c.id == openMenu;

              return (
                <div
                  key={c.id}
                  className={route.includes(c.path) ? "text-primary" : ""}
                >
                  <div
                    className="flex items-center justify-between cursor-pointer gap-2"
                    onClick={() => (hasChildren ? toggleMenu(c.id) : null)}
                  >
                    {!hasChildren ? (
                      <Link
                        href={`/${lang}/dashboard/${c.path}`}
                        className="flex items-center gap-2 flex-1"
                      >
                        {c.icon}
                        {!isClosed && <p>{c.title}</p>}
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2 flex-1">
                        {c.icon}
                        {!isClosed && <p>{c.title}</p>}
                      </div>
                    )}

                    {!isClosed &&
                      hasChildren &&
                      (isOpen ? (
                        <ExpandLessIcon fontSize="small" />
                      ) : (
                        <ExpandMoreIcon fontSize="small" />
                      ))}
                  </div>

                  {/* children */}
                  <div
                    className={`py-5 grid transition-all duration-300 overflow-hidden ${
                      isOpen && !isClosed
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="flex flex-col gap-5 overflow-hidden ps-8">
                      {hasChildren &&
                        c.children.map((child: any) => (
                          <Link
                            key={child.id}
                            href={`/${lang}/dashboard/${child.path}`}
                            className={`text-sm text-gray-600 hover:text-primary ${
                              route == `/${lang}/dashboard/${child.path}`
                                ? "text-primary"
                                : ""
                            }`}
                          >
                            {child.title}
                          </Link>
                        ))}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
