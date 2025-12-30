import React from "react";
import { Modal, ModalBody, ModalHeader } from "reactstrap";
import AddProduct from "../../pages/product-management/AddProduct";

const AddProductModal = (props) => {
  const { isOpen, toggle, showVendorList } = props;
  return (
    <Modal isOpen={isOpen} className={"modal-lg modal-dialog-centered"}>
      <ModalHeader toggle={() => toggle()}></ModalHeader>
      <ModalBody>
        <AddProduct
          hide={true}
          close={toggle}
          showVendorList={showVendorList}
        />
      </ModalBody>
    </Modal>
  );
};

export default AddProductModal;
