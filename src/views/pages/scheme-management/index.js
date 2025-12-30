import React, { useEffect, useState } from "react";

import { Button, Card, CardBody, CardText } from "reactstrap";
import SchemeListTable from "../../components/scheme-list";
//** Table Css */
import "@styles/react/libs/tables/react-dataTable-component.scss";

import useJwt from "@src/auth/jwt/useJwt";

import { Plus } from "react-feather";
import { Navigate, useNavigate } from "react-router-dom";

function index() {
    const [tableData, setTableData] = useState([]);
    const [rawProductsList, setRawProductList] = useState([]);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const handleNavigate = (uid = "") => {
        navigate("/scheme/add", { state: { productId: uid,rawProductsList: rawProductsList  } });
    };
    async function getRawProductList() {
      try {
        const { data } = await useJwt.getProduct();
        //const arr = data.map((p) => ({ label: p.productName, value: p.id }));
        setRawProductList(data);
      } catch (e) {
        console.log({ e });
      }
    }
    const getTableData = async () => {
        let isLoad = true;
        setIsLoading(isLoad);
        await useJwt
          .getSchemes()
          .then((res) => {
            isLoad = !isLoad;
    
            setTableData(res.data);
          })
          .catch((err) => {
            isLoad = !isLoad;
            console.log(err.response);
          });
        setIsLoading(isLoad);
      };
    useEffect(() => {
       getTableData();
       getRawProductList();
     }, []);
    return (
    <div>
      <Card>
        <CardBody
          className={"d-flex justify-content-between align-items-center"}
        >
          <div>
            <CardText tag={"h3"}>Scheme List</CardText>
          </div>
          <Button.Ripple
            outline
            color="primary"
            onClick={() => handleNavigate()}
          >
            <Plus size={14} />
            <span className="align-middle ms-25">Scheme</span>
          </Button.Ripple>
        </CardBody>
      </Card>
      <Card>
      <SchemeListTable data={[...tableData]} editData={handleNavigate} /> 
      </Card>
    </div>
  );
}

export default index