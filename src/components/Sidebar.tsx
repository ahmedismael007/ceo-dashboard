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
import { Avatar, IconButton, Tooltip } from "@mui/material";
import { useRouter } from "next/navigation";

const Sidebar = ({ dict, lang }: { dict: any; lang: string }) => {
  const router = useRouter();
  const items = [
    {
      id: 1,
      title: dict.sidebar.home,
      icon: <HomeIcon />,
      path: "dashboard",
    },
    {
      id: 2,
      title: dict.sidebar.organizational_structure,
      icon: <Diversity2Icon />,
      categories: [
        {
          id: 1,
          title: dict.sidebar.vision,
          icon: <RemoveRedEyeIcon />,
          path: "organizational-structure/vision",
        },
        {
          id: 2,
          title: dict.sidebar.goals,
          icon: <FlagIcon />,
          path: "organizational-structure/goals",
        },
        {
          id: 3,
          title: dict.sidebar.organization_structure,
          icon: <AccountTreeIcon />,
          path: "organizational-structure/organization-structure",
        },
        {
          id: 4,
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
      categories: [
        {
          id: 1,
          icon: <BadgeIcon />,
          title: dict.sidebar.projects,
          path: "project-management/projects",
        },
        {
          id: 2,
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
      categories: [
        {
          id: 1,
          title: "التوظيف",
          path: "employment",
          children: [
            {
              id: 1,
              title: "الوظائف",
              path: "hr/employment/jobs",
            },
            {
              id: 2,
              title: "إعلانات التوظيف",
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
          id: 2,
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
          id: 3,
          title: "الورديات",
        },
        {
          id: 4,
          title: "الحضور والانصراف",
        },
        {
          id: 5,
          title: "الإجازات السنوية",
        },
        {
          id: 6,
          title: "الأذونات",
        },
        {
          id: 7,
          title: "المهام",
        },
        {
          id: 8,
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
          id: 9,
          title: "المهام",
        },
        {
          id: 10,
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
      categories: [
        {
          id: 1,
          icon: <DashboardIcon />,
          title: dict.sidebar.dashboard,
          path: "dashboard",
        },
        {
          id: 2,
          icon: <AssessmentIcon />,
          title: dict.sidebar.reports,
          path: "reports",
        },
        {
          id: 3,
          icon: <MonetizationOnIcon />,
          title: dict.sidebar.sales,
          children: [
            { id: 1, title: dict.sidebar.quotes, path: "estimates" },
            { id: 2, title: dict.sidebar.invoices, path: "invoicing" },
            {
              id: 3,
              title: dict.sidebar.customer_payments,
              path: "customer-payments",
            },
            {
              id: 4,
              title: dict.sidebar.recurring_invoices,
              path: "recurring-invoices",
            },
            { id: 5, title: dict.sidebar.cash_invoice, path: "invoices" },
            { id: 6, title: dict.sidebar.credit_notes, path: "credit-notes" },
            {
              id: 7,
              title: dict.sidebar.delivery_notes,
              path: "delivery-notes",
            },
            { id: 8, title: dict.sidebar.invoicing_api, path: "invoicing-api" },
          ],
        },
        {
          id: 4,
          icon: <ShoppingBasketIcon />,
          title: dict.sidebar.purchases,
          children: [
            { id: 1, title: dict.sidebar.bills, path: "bills" },
            {
              id: 2,
              title: dict.sidebar.supplier_payments,
              path: "supplier-payments",
            },
            { id: 3, title: dict.sidebar.expenses, path: "expenses" },
            { id: 4, title: dict.sidebar.debit_notes, path: "debit-notes" },
            {
              id: 5,
              title: dict.sidebar.purchase_orders,
              path: "purchase-orders",
            },
          ],
        },
        {
          id: 5,
          icon: <SupportAgentIcon />,
          title: dict.sidebar.customers_and_suppliers,
          children: [
            {
              id: 1,
              title: dict.sidebar.contacts,
              path: "accounting/contacts",
            },
          ],
        },
        {
          id: 6,
          icon: <PersonIcon />,
          title: dict.sidebar.payroll_and_employees,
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
          id: 7,
          icon: <MiscellaneousServicesIcon />,
          title: dict.sidebar.products_and_services,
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
          id: 8,
          icon: <CalculateIcon />,
          title: dict.sidebar.for_accountans,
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
          id: 9,
          icon: <AccountBalanceIcon />,
          title: dict.sidebar.bank_accounts,
          path: "accounting/bank-accounts",
        },
        {
          id: 10,
          icon: <ExtensionIcon />,
          title: dict.sidebar.fixed_assets,
          path: "accounting/fixed-assets",
        },
        {
          id: 11,
          icon: <HubIcon />,
          title: dict.sidebar.cost_centers,
          path: "accounting/cost-centers",
        },
        {
          id: 13,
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
      Children: [],
      categories: [
        { id: 1, title: "البوفيه", path: "buffet/buffet" },
        { id: 2, title: "الأقسام", path: "buffet/categories" },
        { id: 3, title: "المنتجات", path: "buffet/products" },
        { id: 4, title: "الطلبات", path: "buffet/orders" },
      ],
    },
    {
      id: 7,
      title: "المنتجات والخدمات",
      icon: <LocalMallIcon />,
      categories: [
        { id: 1, title: "الأقسام" },
        { id: 2, title: "المنتجات والخدمات" },
        { id: 3, title: " عدد المشاهدات" },
      ],
    },
    {
      id: 8,
      title: dict.sidebar.website_settings,
      icon: <LanguageIcon />,
      categories: [],
    },
  ];

  const [isClosed, setIsClosed] = useState(false);
  const [openMenu, setOpenMenu] = useState<number>(0);
  const [openItem, setOpenItem] = useState<number>(1);

  const toggleSidebar = () => setIsClosed((prev) => !prev);

  const toggleMenu = (id: number) => {
    setOpenMenu(id);
  };

  const toggleItem = (id: number) => {
    setOpenItem(id);
    const item = items.find((item) => item.id == id);
    router.push(
      `${lang}/dashboard${item?.path}` ||
        `${lang}/dashboard${item?.categories?.[0].path}` ||
        ""
    );
  };

  useEffect(() => {
    if (isClosed) {
      setOpenMenu(0);
    }
  }, [isClosed]);

  return (
    <aside className="flex h-screen">
      <div className="w-13 bg-primary py-5 flex flex-col justify-between items-center h-screen fixed">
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
                  <div className={openItem == item.id ? "text-white" : ""}>
                    {item.icon}
                  </div>
                </IconButton>
              </Tooltip>
            </div>
          ))}
        </div>

        {/* Company */}
        <Avatar></Avatar>
      </div>
      <div
        className={`bg-slate-100 h-auto overflow-y-auto text-nowrap overflow-x-hidden scrollbar-none py-3 transition-all duration-200 shrink-0  ${
          isClosed ? "w-[0px]" : "w-[300px] px-3"
        }`}
      >
        {items.map((i) => {
          return (
            // <div key={i.id} className={`mb-10 ${isClosed && "flex"}`}>
            //   <div
            //     className={`flex ${
            //       isClosed ? "ps-2" : "justify-between"
            //     } items-center font-semibold mb-2 cursor-pointer w-full`}
            //     onClick={() => toggleItem(i.id)}
            //   >
            //     <div className="flex items-center gap-3 ">
            //       {i.icon}
            //       {!isClosed && <p>{i.title}</p>}
            //     </div>

            //     {!isClosed &&
            //       i.categories &&
            //       i.categories.length > 0 &&
            //       (isItemOpen ? (
            //         <ExpandLessIcon fontSize="small" />
            //       ) : (
            //         <ExpandMoreIcon fontSize="small" />
            //       ))}
            //   </div>

            //   <div
            //     className={`grid transition-all duration-300 overflow-hidden ${
            //       isItemOpen && !isClosed
            //         ? "grid-rows-[1fr] opacity-100"
            //         : "grid-rows-[0fr] opacity-0"
            //     }`}
            //   >
            //     {/* Categories */}

            //     <div className="overflow-hidden">
            //       {i.categories?.map((c: any) => {
            //         const hasChildren = c.children && c.children.length > 0;
            //         const isOpen = openMenus[c.id];

            //         return (
            //           <div key={c.id} className="pt-5 ps-5  ">
            //             <div
            //               className="flex items-center justify-between cursor-pointer gap-2"
            //               onClick={() =>
            //                 hasChildren ? toggleMenu(c.id) : null
            //               }
            //             >
            //               {c.path ? (
            //                 <Link
            //                   href={`/${lang}/dashboard/${c.path}`}
            //                   className="flex items-center gap-2 flex-1"
            //                 >
            //                   {c.icon}
            //                   {!isClosed && <p>{c.title}</p>}
            //                 </Link>
            //               ) : (
            //                 <div className="flex items-center gap-2 flex-1">
            //                   {c.icon}
            //                   {!isClosed && <p>{c.title}</p>}
            //                 </div>
            //               )}

            //               {!isClosed &&
            //                 hasChildren &&
            //                 (isOpen ? (
            //                   <ExpandLessIcon fontSize="small" />
            //                 ) : (
            //                   <ExpandMoreIcon fontSize="small" />
            //                 ))}
            //             </div>

            //             {/* children */}
            //             <div
            //               className={`ml-6 mt-2 grid transition-all duration-300 overflow-hidden ${
            //                 isOpen && !isClosed
            //                   ? "grid-rows-[1fr] opacity-100"
            //                   : "grid-rows-[0fr] opacity-0"
            //               }`}
            //             >
            //               <div className="flex flex-col gap-4 overflow-hidden ps-8">
            //                 {hasChildren &&
            //                   c.children.map((child: any) => (
            //                     <Link
            //                       key={child.id}
            //                       href={`/${lang}/dashboard/${child.path}`}
            //                       className="text-sm text-gray-600 hover:text-black"
            //                     >
            //                       {child.title}
            //                     </Link>
            //                   ))}
            //               </div>
            //             </div>
            //           </div>
            //         );
            //       })}
            //     </div>
            //   </div>
            // </div>
            ""
          );
        })}
      </div>
    </aside>
  );
};

export default Sidebar;
