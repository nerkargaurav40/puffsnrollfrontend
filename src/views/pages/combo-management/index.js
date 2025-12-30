import React, { useEffect, useState } from "react";

import { Button, Card, CardBody, CardText } from "reactstrap";

//** Table Css */
import "@styles/react/libs/tables/react-dataTable-component.scss";

import useJwt from "@src/auth/jwt/useJwt";
import ComboListTable from "../../components/combo-list";
import { Plus } from "react-feather";
import { Navigate, useNavigate } from "react-router-dom";

function index() {
    const [tableData, setTableData] = useState([]);
    
    const navigate = useNavigate();
    
    const handleNavigate = (uid = "") => {
        navigate("/combo/add", { state: { productId: uid } });
    };
    useEffect(() => {
        (async () => {
          try {
            const {data}=await useJwt.getCombos()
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
            <CardText tag={"h3"}>Combo List</CardText>
          </div>
          <Button.Ripple
            outline
            color="primary"
            onClick={() => handleNavigate()}
          >
            <Plus size={14} />
            <span className="align-middle ms-25">Combo</span>
          </Button.Ripple>
        </CardBody>
      </Card>
      <Card>
      <ComboListTable data={[...tableData]} editData={handleNavigate} />
      </Card>
    </div>
  );
}

export default index