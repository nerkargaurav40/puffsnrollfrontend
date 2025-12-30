import { title } from "process";
import { Circle, Repeat, ShoppingBag, Square } from "react-feather";

export default [
  {
    id: "outletManagement",
    title: "Order Management",
    icon: <Repeat size={20} />,
    badge: "light-warning",
    badgeText: "2",
    children: [
      {
        id: "create-order",
        title: "Order Creation",
        icon: <Circle size={12} />,
        navLink: "/order/manage",
        action: "read",
        resource: "order",
      },
      {
        id: "order-status",
        title: "Orders List",
        icon: <Circle size={12} />,
        navLink: "/order/status",
        action: "read",
        resource: "order-status",
      },
    ],
  },
  {
    id: "userOrderManagement",
    title: "User Order Management",
    icon: <ShoppingBag size={20} />,
    navLink: "/order/user",
    action: "read",
    resource: "user-order",
  },
  {
    id: "POS",
    title: "POS",
    icon: <Square size={20} />,
    action: "read",
    resource: "pos",
    children: [
      {
        id: "pos",
        title: "Point of sale",
        icon: <ShoppingBag size={20} />,
        navLink: "/pos",
        action: "read",
        resource: "pos",
      },

      {
        id: "customer-management",
        title: "Customer management",
        icon: <ShoppingBag size={20} />,
        navLink: "/pos/customer",
        action: "read",
        resource: "customer-management",
      },
    ],
  },
  {
    id: "stockManagement",
    title: "Stock Management",
    icon: <ShoppingBag size={20} />,
    navLink: "/stock",
    action: "read",
    resource: "stock-management",
  },
  {
    id: "invoiceManagement",
    title: "Invoice Management",
    icon: <Square size={20} />,
    navLink: "/invoice",
    action: "read",
    resource: "invoice-management",
  },
  
  {
    id: "custorder",
    title: "Customize Order",
    icon: <Repeat size={20} />,
    children: [
      {
        id: "create-custorder",
        title: "Order List",
        icon: <Circle size={12} />,
        navLink: "/custom/order",
        action: "read",
        resource: "customize-order",
      },
      {
        id: "order-status",
        title: "Create Order",
        icon: <Circle size={12} />,
        navLink: "/custom/orderAdd",
        action: "read",
        resource: "customize-order",
      },
    ],
  },
  /* {
    id:"summary",
    title: "Summary",
    icon: <Repeat size={20} />,
    children:[
      {
        id:"sale-report",
        title: "Sale Report",
        icon: <Circle size={12} />,
        navLink: "sales/salesummary",
        action: "read",
        resource: "sale",
      }
    ]
  } */
];
