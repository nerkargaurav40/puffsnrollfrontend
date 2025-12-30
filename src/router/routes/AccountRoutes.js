import { lazy } from "react";

const OrderManagement = lazy(() =>
  import("../../views/pages/account-management/order-view")
);
const ManageInventry = lazy(() =>
  import(
    "../../views/pages/account-management/inventry-management/ManageInventry"
  )
);

const CreateInvoice = lazy(() =>
  import("../../views/pages/account-management/invoice-management/create")
);

const PrintInvoice = lazy(() =>
  import("../../views/pages/account-management/invoice-management/invoicePrint")
);

const AttendanceManagement = lazy(() =>
  import("../../views/components/employee/attendance/index")
);

const AccountRoutes = [
  {
    path: "/account/orders",
    element: <OrderManagement />,
    meta: {
      action: "read",
      resource: "orders-list",
    },
  },
  {
    path: "/inventry/manage",
    element: <ManageInventry />,
    meta: {
      action: "read",
      resource: "invoice-manage",
    },
  },
  {
    path: "/invoice/create",
    element: <CreateInvoice />,
    meta: {
      action: "read",
      resource: "invoice-manage",
    },
  },
  {
    path: "/invoice/print",
    element: <PrintInvoice />,
    meta: {
      action: "read",
      resource: "invoice-manage",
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
];

export default AccountRoutes;
