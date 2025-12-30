import React, { useEffect, useState } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import { Row } from "reactstrap";
import ProductsList from "./ProductsList";
import OrderProductForm from "./OrderProductForm";

const ModifyOrder = () => {
  //** State  */
  const [option, setOption] = useState([]);

  //** fetch Product with uid */
  async function getCreatedProduct() {}

  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getProduct();
        console.log({ data });
        const updatedData = data.map((d) => ({
          ...d,
          productQty: 0,
          label: d.productName,
          value: d,
        }));
        setOption([...updatedData]);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  return (
    <Row>
      <Col sm="12" md="6">
        <OrderProductForm option={option} />
      </Col>
      <Col sm="12" md="6"></Col>
    </Row>
  );
};

export default ModifyOrder;
