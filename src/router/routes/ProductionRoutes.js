import { lazy } from "react";

const OrderReceived = lazy(() =>
  import("../../views/pages/factory-management")
);
const PrintOrders = lazy(() =>
  import("../../views/pages/factory-management/PrintOrders")
);

export default [
  {
    path: "/orders",
    element: <OrderReceived />,
    meta: {
      action: "read",
      resource: "product-orders",
    },
  },
  {
    path: "/product/order/print",
    element: <PrintOrders />,
    meta: {
      layout: "blank",
      action: "read",
      resource: "orders-print",
    },
  },
];
