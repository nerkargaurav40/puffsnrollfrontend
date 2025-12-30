import React, { useState, useContext } from "react";
import { Row, Col, Input, InputGroup, Card, CardBody, Label } from "reactstrap";
import { POSContext } from ".";
import Select from "react-select";
import { selectThemeColors } from "@utils";
const SelectSearchBar = () => {
  const { customer, setSelectedCustomer } = useContext(POSContext);

  const namearr = customer.map((el) => ({
    value: el.uid,
    label: el.first_name + " " + el.last_name,
    ...el,
  }));
  const phonearr = customer.map((el) => ({
    value: el.uid,
    label: el.mobile,
    ...el,
  }));

  return (
    <Card>
      <CardBody>
        <Row>
          <Col lg="6" md="12">
            <Label>Search Contact No</Label>

            <Select
              theme={selectThemeColors}
              className="react-select"
              classNamePrefix="select"
              name="clear"
              onChange={setSelectedCustomer}
              options={phonearr}
              isClearable
            />
          </Col>

          <Col lg="6" md="12">
            <Label>Search Customer Name</Label>

            <Select
              theme={selectThemeColors}
              className="react-select"
              classNamePrefix="select"
              name="clear"
              onChange={setSelectedCustomer}
              options={namearr}
              isClearable
            />
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default SelectSearchBar;
