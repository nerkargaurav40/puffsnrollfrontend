import React, { Fragment } from "react";
import { Button, Col, Row } from "reactstrap";

import { useFieldArray, useForm } from "react-hook-form";

import InventryDetails from "./InventryDetails";
import OrderForm from "./FormTable";

const index = () => {


    
  const { control } = useForm();
  return (
    <Fragment>
      <Row>
        <Col sm="12">
          <InventryDetails control={control} />
        </Col>
        <Col sm="12">
          <OrderForm control={control} />
        </Col>

        <Col sm="12" className="d-flex justify-content-center gap-1">
          <Button color="danger" outline>Cancel</Button>
          <Button color="primary" className="px-5">Save</Button>
        </Col>
      </Row>
    </Fragment>
  );
};

export default index;
