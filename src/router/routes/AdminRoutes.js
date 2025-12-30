import { lazy } from "react";

const VendorManagement = lazy(() =>
  import("../../views/pages/vendor-management")
);
const DashboardEcommerce = lazy(() =>
  import("../../views/dashboard/ecommerce")
);
const MasterManagement = lazy(() =>
  import("../../views/pages/master-management")
);
const Tax = lazy(() => import("../../views/pages/master-management/tax/index"));
const Measurement = lazy(() =>
  import("../../views/pages/master-management/measurement/index")
);
const Packaging = lazy(() =>
  import("../../views/pages/master-management/packaging/index")
);
const Subcategory = lazy(() =>
  import("../../views/pages/master-management/subcategory/index")
);
const UserManagement = lazy(() =>
  import("../../views/pages/user-management/index")
);
const ProductManagement = lazy(() =>
  import("../../views/pages/product-management")
);
const AddProduct = lazy(() =>
  import("../../views/pages/product-management/AddProduct")
);
const Department = lazy(() =>
  import("../../views/pages/master-management/department/index")
);

const InventoryManagement = lazy(() =>
  import("../../views/pages/inventory-management/index")
);

const AttendanceManagement = lazy(() =>
  import("../../views/components/employee/attendance/index")
);

const Sale = lazy(() => import("../../views/pages/sales-summary/sale"));

const ProductSale = lazy(() => import("../../views/pages/sales-summary/product"));

const StockSale = lazy(()=>import("../../views/pages/sales-summary/stock"));

const Scheme = lazy(() => import("../../views/pages/scheme-management"));

const SchemeAdd = lazy(() => import("../../views/pages/scheme-management/AddScheme"));

const Combo = lazy(()=>import("../../views/pages/combo-management"));

const ComboAdd = lazy(()=>import("../../views/pages/combo-management/AddCombo"));

const DashboardRoutes = [
  {
    path: "/admin/master",
    element: <MasterManagement />,
    meta: {
      action: "read",
      resource: "master-management",
    },
  },
  {
    path: "/master/tax/",
    element: <Tax />,
    meta: {
      action: "read",
      resource: "tax",
    },
  },
  {
    path: "/master/measurement/",
    element: <Measurement />,
    meta: {
      action: "read",
      resource: "measurement",
    },
  },
  {
    path: "/master/packaging",
    element: <Packaging />,
    meta: {
      action: "read",
      resource: "packaging",
    },
  },

  {
    path: "/master/subcategory/",
    element: <Subcategory />,
    meta: {
      action: "read",
      resource: "subcategory",
    },
  },

  {
    path: "/vendor/list",
    element: <VendorManagement />,
    meta: {
      action: "read",
      resource: "vendor-management",
    },
  },
  {
    path: "/admin/user",
    element: <UserManagement />,
    meta: {
      action: "read",
      resource: "user-management",
    },
  },
  {
    path: "/product/list",
    element: <ProductManagement />,
    meta: {
      action: "read",
      resource: "product-management",
    },
  },
  {
    path: "/product/add",
    element: <AddProduct />,
    meta: {
      action: "read",
      resource: "product-management",
    },
  },
  {
    path: "/dashboard/ecommerce",
    element: <DashboardEcommerce />,
    meta: {
      action: "read",
      resource: "",
    },
  },
  {
    path: "/master/department",
    element: <Department />,
    meta: {
      action: "read",
      resource: "master-management",
    },
  },
  {
    path: "/inventory/",
    element: <InventoryManagement />,
    meta: {
      action: "read",
      resource: "inventory-management",
    },
  },
  {
    path: "/emp/attendance",
    element: <AttendanceManagement />,
    meta: {
      action: "read",
      resource: "attendance-manage",
    },
  },
  {
    path: "/sales/salesummary",
    element: <Sale />,
    meta: {
      action: "read",
      resource: "sale",
    },
  },
  {
    path: "/sales/productsummary",
    element: <ProductSale />,
    meta: {
      action: "read",
      resource: "productsale",
    },
  },
  {
    path: "/sales/stocksummary",
    element: <StockSale />,
    meta: {
      action: "read",
      resource: "stocksale",
    },
  },
  {
    path: "/scheme/",
    element: <Scheme />,
    meta: {
      action: "read",
      resource: "scheme-management",
    },
  },
  {
    path: "/combo/",
    element: <Combo />,
    meta: {
      action: "read",
      resource: "combo-management",
    },
  },
  {
    path: "/scheme/add",
    element: <SchemeAdd />,
    meta: {
      action: "read",
      resource: "scheme-management",
    },
  },
  {
    path: "/combo/add",
    element: <ComboAdd />,
    meta: {
      action: "read",
      resource: "combo-management",
    },
  },
];

export default DashboardRoutes;
