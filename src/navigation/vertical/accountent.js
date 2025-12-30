import { ShoppingBag } from "react-feather";

export default [
  {
    id: "order-progress",
    title: "Order Management",
    icon: <ShoppingBag size={20} />,
    navLink: "/account/orders",
    action: "read",
    resource: "orders-list",
  },
];
