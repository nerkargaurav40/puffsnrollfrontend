import InputNumber from "rc-input-number";
import React, { Fragment } from "react";
import { Minus, Plus } from "react-feather";
import { Controller } from "react-hook-form";
import {
  Card,
  CardBody,
  CardHeader,
  Col,
  Input,
  InputGroup,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";

const InventryForm = (props) => {
  return (
    <Fragment>
      <Row>
        <Col sm="12" md="6" lg="5" className="mb-1">
          <Label className="text-uppercase">Product</Label>
          <Controller
            control={props.control}
            name=""
            render={({ field, fieldState }) => (
              <Fragment>
                <Input {...field} type="text" />
                {fieldState?.error && (
                  <small className="text-danger">
                    {fieldState?.error?.message}
                  </small>
                )}
              </Fragment>
            )}
          />
        </Col>
        <Col sm="8" md="4" lg="3" className="mb-1">
          <Label className="text-uppercase">Cost</Label>
          <Controller
            control={props.control}
            name=""
            render={({ field, fieldState }) => (
              <Fragment>
                <Input {...field} type="text" />
                {fieldState?.error && (
                  <small className="text-danger">
                    {fieldState?.error?.message}
                  </small>
                )}
              </Fragment>
            )}
          />
        </Col>
        <Col sm="4" md="2" lg="4" className="mb-1">
          <Label className="text-uppercase">Stock</Label>
          <Controller
            control={props.control}
            name=""
            render={({ field, fieldState }) => (
              <div className="d-flex align-items-baseline gap-1">
                <Label>Required :</Label>
                <InputNumber
                  value={field.value}
                  defaultValue={20}
                  upHandler={<Plus />}
                  //   disabled={isDisabled}
                  //   readOnly={isReadOnly}
                  downHandler={<Minus />}
                  id="controlled-number-input"
                  onChange={(value) => field.onChange(value)}
                />
                {fieldState?.error && (
                  <small className="text-danger">
                    {fieldState?.error?.message}
                  </small>
                )}
              </div>
            )}
          />
        </Col>
      </Row>
      <Row className="justify-content-between">
        <Col sm="12" md="6" lg="5" className="mb-1">
          <Label className="text-uppercase">SKU</Label>
          <Controller
            control={props.control}
            name=""
            render={({ field, fieldState }) => (
              <Fragment>
                <Input {...field} type="text" />
                {fieldState?.error && (
                  <small className="text-danger">
                    {fieldState?.error?.message}
                  </small>
                )}
              </Fragment>
            )}
          />
        </Col>

        <Col
          sm="12"
          md="2"
          lg="4"
          className="mb-1"
          order={{ sm: 1, default: 2 }}
        >
          <Label className="text-uppercase">Stock/Warehouse</Label>
          <Controller
            control={props.control}
            name=""
            render={({ field, fieldState }) => (
              <Fragment>
                <InputGroup>
                  <InputGroupText>QTY</InputGroupText>
                  <Input disabled={true} value={74} />
                </InputGroup>
              </Fragment>
            )}
          />
        </Col>
      </Row>
    </Fragment>
  );
};

const FormTable = (props) => {
  const { control } = props;
  return (
    <Card>
      <CardHeader className="border-bottom mb-2">
        <h3 className="text-uppercase text-primary fw-bolder">order items</h3>
      </CardHeader>
      <CardBody>
        <CardBody className="p-2 border rounded">
          <Row>
            <Col sm="12" md="12">
              <InventryForm control={control} />
            </Col>
          </Row>
        </CardBody>
      </CardBody>
    </Card>
  );
};

export default FormTable;
