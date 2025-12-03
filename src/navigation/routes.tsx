import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import PersonIcon from "@mui/icons-material/Person";
import CalculateIcon from "@mui/icons-material/Calculate";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ExtensionIcon from "@mui/icons-material/Extension";
import HubIcon from "@mui/icons-material/Hub";
import LanguageIcon from "@mui/icons-material/Language";
import ApartmentIcon from "@mui/icons-material/Apartment";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FlagIcon from "@mui/icons-material/Flag";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import DesignServicesOutlinedIcon from "@mui/icons-material/DesignServicesOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import EqualizerOutlinedIcon from "@mui/icons-material/EqualizerOutlined";
import AddTaskOutlinedIcon from "@mui/icons-material/AddTaskOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";

import { AppRoute } from "@/types/navigation";

export default function getRoutes(dict: any): AppRoute[] {
  return [
    {
      id: 1,
      title: dict.sidebar.home,
      icon: <HomeOutlinedIcon />,
      path: "home",
    },
    {
      id: 2,
      title: dict.sidebar.organizational_structure,
      icon: <AccountTreeOutlinedIcon />,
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
          title: dict.sidebar.branches,
          icon: <ApartmentIcon />,
          path: "branches",
        },
      ],
    },
    {
      id: 3,
      title: dict.sidebar.project_management,
      icon: <DesignServicesOutlinedIcon />,
      path: "project-management",
    },
    {
      id: 4,
      title: dict.sidebar.hr,
      icon: <AssignmentIndOutlinedIcon />,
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
              path: "hr/employment/job-applications",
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
      icon: <AccountBalanceOutlinedIcon />,
      path: "accounting",
      categories: [
        {
          id: 5.1,
          icon: <EqualizerOutlinedIcon />,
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
          path: "accounting/sales",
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
          path: "accounting/customers",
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
          icon: <WarehouseOutlinedIcon />,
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
          path: "accounting/accountant",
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
          icon: <AddTaskOutlinedIcon />,
          title: dict.sidebar.projects,
          path: "accounting/projects",
        },
        {
          id: 5.14,
          icon: <StorefrontOutlinedIcon />,
          title: dict.sidebar.branches,
          path: "accounting/branches",
        },
      ],
    },
    {
      id: 6,
      title: dict.sidebar.buffet,
      icon: <LocalCafeOutlinedIcon />,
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
      title: dict.sidebar.products_service,
      icon: <LocalMallOutlinedIcon />,
      path: "products",
      categories: [
        {
          id: 7.1,
          title: dict.products.categories,
          path: "products/categories",
        },
        {
          id: 7.2,
          title: dict.products.catserivce,
          path: "products/products-services",
        },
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
}
