import { lazy } from "react";

const OrderManagement = lazy(() =>
  import("../../views/pages/order-management")
);
const OrderStatus = lazy(() =>
  import("../../views/pages/order-management/OrderStatus")
);
const UserOrder = lazy(() => import("../../views/pages/user-order"));
const POS = lazy(() => import("../../views/pages/pos/point-of-sale"));
const Customer = lazy(() =>
  import("../../views/pages/pos/customer-management")
);
const CustomerInfo = lazy(() =>
  import("../../views/pages/pos/customer-management/info")
);
const PrintOrders = lazy(() =>
  import("../../views/pages/pos/point-of-sale/Print")
);
const StockManagement = lazy(() =>
  import("../../views/pages/stock-management")
);

const InvoiceManagement = lazy(() =>
  import("../../views/pages/invoice-management")
);

const InvoiceView = lazy(() =>
  import("../../views/pages/invoice-management/view")
);

const CustOrder = lazy(()=> import("../../views/pages/cust-order/Index"));

const CustOrderAdd = lazy(() => import("../../views/pages/cust-order/Add"));

const CustOrderView = lazy(() => import("../../views/pages/cust-order/View"))

const CustOrderPrint = lazy(() => import("../../views/pages/cust-order/Print"));


const Sale = lazy(() => import("../../views/pages/sales-summary/sale"));

const ProductSale = lazy(() => import("../../views/pages/sales-summary/product"));

export default [
  {
    path: "/order/manage",
    element: <OrderManagement />,
    meta: {
      action: "read",
      resource: "order",
    },
  },
  {
    path: "/order/status",
    element: <OrderStatus />,
    meta: {
      action: "read",
      resource: "order-status",
    },
  },
  {
    path: "/order/user",
    element: <UserOrder />,
    meta: {
      action: "read",
      resource: "user-order",
    },
  },
  {
    path: "/pos",
    element: <POS />,
    meta: {
      action: "read",
      resource: "pos",
    },
  },
  {
    path: "/pos/customer",
    element: <Customer />,
    meta: {
      action: "read",
      resource: "customer-management",
    },
  },
  {
    path: "/pos/customerinfo",
    element: <CustomerInfo />,
    meta: {
      action: "read",
      resource: "customer-management",
    },
  },
  {
    path: "/pos/print",
    element: <PrintOrders />,
    meta: {
      layout: "blank",
      action: "read",
      resource: "pos-print",
    },
  },
  {
    path: "/pos/edit",
    element: <POS />,
    meta: {
      action: "read",
      resource: "pos-edit",
    },
  },
  {
    path: "/stock",
    element: <StockManagement />,
    meta: {
      action: "read",
      resource: "stock-management",
    },
  },
  {
    path: "/invoice",
    element: <InvoiceManagement />,
    meta: {
      action: "read",
      resource: "invoice-management",
    },
  },
  {
    path: "/invoice/view",
    element: <InvoiceView />,
    meta: {
      action: "read",
      resource: "invoice-management",
    },
  },
  {
    path: "/custom/order",
    element: <CustOrder />,
    meta: {
      action: "read",
      resource: "customize-order",
    }
  },
  {
    path: "/custom/orderAdd",
    element: <CustOrderAdd />,
    meta: {
      action: "read",
      resource: "customize-order",
    },
  },
  {
    path: "/custom/view",
    element: <CustOrderView />,
    meta: {
      action: "read",
      resource: "customize-order",
    },
  },
  {
    path: "/custom/print",
    element: <CustOrderPrint />,
    meta: {
      action: "read",
      resource: "customize-order",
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
];
