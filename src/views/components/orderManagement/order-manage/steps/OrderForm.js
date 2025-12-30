import React, { useState } from "react";
import { Button, Col, Form, Label, Row } from "reactstrap";

import { Controller, useFieldArray, useForm } from "react-hook-form";

import { selectThemeColors } from "@utils";

import Select from "react-select";
import SelectedProductList from "./SelectedProductList";

const productList = [
  {
    id: 1,
    name: "Product A",
    price: 25.99,
    description: "This is product A, a great choice for your needs.",
  },
  {
    id: 2,
    name: "Product B",
    price: 39.99,
    description: "Product B is designed with quality in mind.",
  },
  {
    id: 3,
    name: "Product C",
    price: 15.49,
    description: "Product C is affordable and reliable.",
  },
];
const OrderForm = (props) => {
  const { store, stepper } = props;
  //** States */
  const [optionList, setOptionList] = useState(
    productList.map((e) => ({
      label: `${e.name} ${e.price}`,
      value: e.id,
      productQty: 1,
      ...e,
    }))
  );

  const { control, handleSubmit, setValue, watch } = useForm();

  const {
    fields: selectedProduct,
    append,
    remove,
  } = useFieldArray({
    name: "product_details",
    control,
  });

  const onSubmit = async (data) => {
    console.clear();
    store(data);
    stepper.next();
  };

  const handleRemoveFromList = (data) => {
    const option = [...optionList].filter((o) => o.id !== data.value);
    setOptionList(option);
  };

  const handleAdd = (val) => {
    handleRemoveFromList(val);
    append(val);
  };

  const handleRemove = (data, index) => {
    const option = [data, ...optionList];
    setOptionList(option);
    remove(index);
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Row>
        <Col className="mb-1" md="12" sm="12">
          <Label className="form-label">Product Select</Label>
          <Select
            isClearable={false}
            theme={selectThemeColors}
            value={[]}
            options={optionList}
            onChange={(val) => handleAdd(val)}
            formatOptionLabel={(option) => (
              <div className="d-flex justify-content-between">
                <div>{option.name}</div>
                <div>Rs:{option.price}</div>
              </div>
            )}
            className="react-select"
            classNamePrefix="select"
          />
        </Col>
        <Col className="mb-1" md="12" sm="12">
          <SelectedProductList
            selectedProduct={selectedProduct}
            control={control}
            remove={handleRemove}
            setValue={setValue}
          />
        </Col>
        <Col className="mb-1" md="12" sm="12">
          <Button
            className=""
            color="primary"
            type="submit"
            disabled={
              !watch("product_details") || !watch("product_details")?.length
            }
          >
            Save
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default OrderForm;
