import { Repeat } from "react-feather";

export default [
  {
    id: "orders",
    title: "Orders",
    icon: <Repeat size={20} />,
    navLink: "/orders",
    action: "read",
    resource: "product-orders",
  },
];
