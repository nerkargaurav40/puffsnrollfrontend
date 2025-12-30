import React, { useEffect, useState } from "react";

import { Button, Card, CardBody, CardText } from "reactstrap";
import ModalForm from "../../components/vendor-table/ModalForm";
import VendorListTable from "../../components/vendor-table";

//** Table Css */
import "@styles/react/libs/tables/react-dataTable-component.scss";

import useJwt from "@src/auth/jwt/useJwt";

// ** Utils
import { isObjEmpty } from "@utils";
import { Plus } from "react-feather";

const index = () => {
  //** State */
  const [openFormModal, setOpenFormModal] = useState(false);
  const [editRowData, setEditRowData] = useState({});
  const [supplyTypeList, setSupplyTypeList] = useState([]);
  const [accountTypeList, setAccountTypeList] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [productType, setProductType] = useState(1);
  const [rawProductsList, setRawProductList] = useState([
    {
      value: "add-new",
      label: "Add New Vendor",
      type: "button",
      color: "flat-success",
    },
  ]);
  const [showVendorList, setShowVendorList] = useState(true);
  //** handle form modal */
  const toggle = (row = {}) => {
    if (!isObjEmpty(row)) {
      setEditRowData(row);
    } else setEditRowData({});
    setOpenFormModal(!openFormModal);
  };

  async function getSupplyType(id = "") {
    try {
      const { data } = await useJwt.getSupplyType();
      setSupplyTypeList([...data]);
    } catch (e) {}
  }

  async function getAccountTypes() {
    try {
      const { data } = await useJwt.getAccountType();
      setAccountTypeList(data);
    } catch (e) {}
  }

  async function getVendorList() {
    try {
      const { data } = await useJwt.getVendor();
      setTableData(data);
    } catch (e) {}
  }
  async function getRawProductList() {
    try {
      const { data } = await useJwt.getProduct();

      const arr = data
        .filter((p) => p.productType == productType)
        .map((p) => ({ label: p.productName, value: p.id }));
      setRawProductList([
        {
          value: "add-new",
          label: "Add New Product",
          type: "button",
          color: "flat-success",
        },
        ...arr,
      ]);
    } catch (e) {
      console.log({ e });
    }
  }

  useEffect(() => {
    getVendorList();
    getAccountTypes();
    getSupplyType();
    getRawProductList();
  }, []);

  useEffect(() => {
    getRawProductList();
  }, [productType]);

  return (
    <div>
      <Card>
        <CardBody
          className={"d-flex justify-content-between align-items-center"}
        >
          <div>
            <CardText tag={"h3"}>Vendor List</CardText>
          </div>
          <Button.Ripple outline color="primary" onClick={() => toggle()}>
            <Plus size={14} />
            <span className="align-middle ms-25">Vendor</span>
          </Button.Ripple>
        </CardBody>
      </Card>
      <Card>
        <VendorListTable data={[...tableData]} editData={toggle} />
      </Card>

      <ModalForm
        isOpen={openFormModal}
        toggle={toggle}
        supplyTypeList={supplyTypeList}
        accountTypeList={accountTypeList}
        rawProductsList={rawProductsList}
        editRow={editRowData}
        showVendorList={showVendorList}
        setProductType={setProductType}
      />
    </div>
  );
};

export default index;
