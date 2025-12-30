import React from "react";
import { Modal, ModalHeader } from "reactstrap";

import OrderCard from "./OrderCard";

const OrderPriview = (props) => {
  const { data, isOpen, toggle ,action} = props;
  return (
    <Modal isOpen={isOpen} className="modal-lg">
      <ModalHeader toggle={toggle}></ModalHeader>
      <OrderCard selectedProduct={data} action={action} />
    </Modal>
  );
};

export default OrderPriview;
