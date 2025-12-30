import React, { useEffect, useState } from "react";
import { Col, Row, Alert } from "reactstrap";

import ProductsList from "../../components/orderManagement/ProductsList";
import OrdersCard from "../../components/orderManagement/OrderCard";

import useJwt from "@src/auth/jwt/useJwt";

//** CSS */
// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";
import toast from "react-hot-toast";
import OrderPriview from "../../components/orderManagement/OrderPriview";

const ManageOrder = () => {
  //** State */
  const [tableData, setTableData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [searchValue, setSearchValue] = useState("");
  const [openPriview, setopenPriview] = useState(false);

  const toggle = () => setopenPriview(!openPriview);
  //** Fetch Table List */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getPnrProducts();
        const updatedData = data.map((d) => ({ ...d, productQty: 0 }));
        setTableData([...updatedData]);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  /* const handleQty = (productQty = 0, isVarient = 0, uid = null) => {
    const tableList = [...tableData];
    let index;

    const selectProductList = { ...selectedProduct };
    if (isVarient == 0) {
      index = tableList.findIndex((product) => product.uid === uid);
    } else {
      index = tableList.findIndex((product) =>
        product.variants?.some((variant) => variant.uid === uid)
      );
    }

    if (index !== -1) {
      if (isVarient == 0) {
        tableList[index]["productQty"] = productQty;
      } else {
        tableList[index]["productVarientsQty"] = productQty;
      }

      if (!selectProductList[uid] && productQty > 0) {
        selectProductList[uid] = tableList[index];
      } else if (selectProductList[uid] && productQty == 0) {
        delete selectProductList[uid];
      } else {
        selectProductList[uid] = tableList[index];
      }
      if (isVarient == 1) {
        selectProductList[uid]["productVarients"] = tableList[index];
      }
      console.log(selectProductList);

      setSelectedProduct({ ...selectProductList });

      setTableData([...tableList]);
    }
  }; */
  const handleQty = (productQty = 0, isVarient = 0, uid = null) => {
    const tableList = [...tableData];
    let productIndex, variantIndex;

    const selectProductList = { ...selectedProduct };
    console.log(selectProductList);
    console.log(isVarient);
    console.log(uid);

    if (isVarient == 0) {
      // Find the index of the product directly
      productIndex = tableList.findIndex((product) => product.uid === uid);
    } else {
      // Find the product that contains the variant with the given uid
      productIndex = tableList.findIndex((product) =>
        product.variants?.some((variant) => variant.uid === uid)
      );
      console.log(productIndex);

      if (productIndex !== -1) {
        // Find the index of the specific variant inside varients array
        variantIndex = tableList[productIndex].variants.findIndex(
          (variant) => variant.uid === uid
        );
        console.log(variantIndex);
      }
    }

    if (productIndex !== -1) {
      if (isVarient == 0) {
        tableList[productIndex]["productQty"] = productQty;
      } else if (variantIndex !== -1) {
        tableList[productIndex].variants[variantIndex]["productVarientsQty"] =
          productQty;
      }

      if (!selectProductList[uid] && productQty > 0) {
        selectProductList[uid] =
          isVarient == 0
            ? tableList[productIndex]
            : { ...tableList[productIndex].variants[variantIndex] };
      } else if (selectProductList[uid] && productQty == 0) {
        delete selectProductList[uid];
      } else {
        selectProductList[uid] =
          isVarient == 0
            ? tableList[productIndex]
            : { ...tableList[productIndex].variants[variantIndex] };
      }

      if (isVarient == 1 && variantIndex !== -1) {
        if (!selectProductList[uid]["productVarients"]) {
          selectProductList[uid]["productVarients"] = [];
        }
        selectProductList[uid]["productVarients"].push(
          tableList[productIndex].variants[variantIndex]
        );
      }

      console.log(selectProductList);

      setSelectedProduct({ ...selectProductList });
      setTableData([...tableList]);
    }
  };
  const handleOrder = async (data) => {
    console.log(data);

    try {
      await useJwt.createOrder(data);
      toast.success("Product on way 🚕");
      toggle();
    } catch (e) {
      console.log("unable to create order", e);
      toast.error("Something went wrong");
    }
  };

  return (
    <Row>
      <Col sm="12" className="mb-2"></Col>
      <Col sm="12" md="12" lg="12">
        <ProductsList
          data={tableData}
          handleQty={handleQty}
          isOrderHave={Object.keys(selectedProduct)?.length}
          toggle={toggle}
        />
      </Col>
      {/* <Col sm="12" md="5" lg="4">
        {Object.values(selectedProduct)?.length ? (
          <OrdersCard
            selectedProduct={Object.values(selectedProduct)}
            handlePlaceOrder={handleCreate}
          />
        ) : (
          <Alert color="info">
            <div className="alert-body">
              <Info size={14} />
              <span className="align-middle ms-50">
                Please Select Products.
              </span>
            </div>
          </Alert>
        )}
      </Col> */}
      <OrderPriview
        isOpen={openPriview}
        toggle={toggle}
        data={Object.values(selectedProduct)}
        action={handleOrder}
      />
    </Row>
  );
};

export default ManageOrder;
