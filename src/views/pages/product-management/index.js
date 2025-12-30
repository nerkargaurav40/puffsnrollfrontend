import React, { useEffect, useState } from "react";

import { Button, Card, CardBody, CardText } from "reactstrap";
import ModalForm from "../../components/vendor-table/ModalForm";
import ProductListTable from "../../components/product-list";

//** Table Css */
import "@styles/react/libs/tables/react-dataTable-component.scss";

import useJwt from "@src/auth/jwt/useJwt";

// ** Utils
import { isObjEmpty } from "@utils";
import { Plus } from "react-feather";
import { Navigate, useNavigate } from "react-router-dom";

const index = () => {
  //** State */
  const [tableData, setTableData] = useState([]);

  const navigate = useNavigate();

  const handleNavigate = (uid = "") => {
    navigate("/product/add", { state: { productId: uid } });
  };

  useEffect(() => {
    (async () => {
      try {
        const {data}=await useJwt.getProduct()
        setTableData([...data])
      } catch (e) {
        console.log(e)
      }
    })();
  }, []);

  return (
    <div>
      <Card>
        <CardBody
          className={"d-flex justify-content-between align-items-center"}
        >
          <div>
            <CardText tag={"h3"}>Product List</CardText>
          </div>
          <Button.Ripple
            outline
            color="primary"
            onClick={() => handleNavigate()}
          >
            <Plus size={14} />
            <span className="align-middle ms-25">Product</span>
          </Button.Ripple>
        </CardBody>
      </Card>
      <Card>
        <ProductListTable data={[...tableData]} editData={handleNavigate} />
      </Card>
    </div>
  );
};

export default index;
