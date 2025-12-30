import React, { Fragment } from "react";
import OrdersCard from "../../components/orderManagement/OrdersCard";
import ManageOrder from "./ManageOrder";

const index = () => {
  return (
    <Fragment>
      <OrdersCard />
      <ManageOrder />
    </Fragment>
  );
};

export default index;
