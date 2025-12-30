// ** React Imports
import { Fragment, useState } from "react";

// ** Reactstrap Imports
import { Button, Card, Collapse } from "reactstrap";

// ** Table Import
import OrderStatusTable from "../../components/orderManagement/OrderStatusTable";

import OrderManage from "../../components/orderManagement/order-manage";
import classnames from "classnames";
import { Plus } from "react-feather";
import { Link } from "react-router-dom";

const OrderStatus = () => {
  //** State */
  const [editOrder, setEditOrder] = useState(false);

  return (
    <Fragment>
      <div className="d-flex justify-content-end">
        <Link to={"/order/manage"}>
          <Button
            color="primary"
            className={"btn-sm mb-2"}
            onClick={() => setEditOrder(!editOrder)}
          >
            <Plus size={14} /> Add
          </Button>
        </Link>
      </div>
      <div
        className={classnames("", {
          "d-none": editOrder,
        })}
      >
        <OrderStatusTable />
      </div>
      <Collapse isOpen={editOrder}>
        <OrderManage />
      </Collapse>
    </Fragment>
  );
};

export default OrderStatus;
