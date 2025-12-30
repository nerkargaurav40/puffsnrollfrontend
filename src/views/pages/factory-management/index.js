import React, { Fragment } from "react";
import OrdersTable from "../../components/factory-management/Table";
import OrderStatusCard from "../../components/factory-management/OrderStatusCard";


// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

const index = () => {
  return (
    <Fragment>
      <OrderStatusCard />
      <OrdersTable />
    </Fragment>
  );
};

export default index;
