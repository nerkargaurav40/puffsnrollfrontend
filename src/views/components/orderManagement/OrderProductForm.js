import React, { Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import { Form, Row } from "reactstrap";

// ** Utils
import { selectThemeColors } from "@utils";

// ** Third Party Components
import Select, { components } from "react-select"; // eslint-disable-line

const OrderProductForm = (props) => {
  //** Props */
  const { options } = props;
  //** Form Hook */
  const { control } = useForm({});
  return (
    <Form>
      <Row>
        <Col sm="12">
          <Controller
            control={control}
            name="order_details"
            render={({ field }) => {
              return (
                <Fragment>
                  <Select
                    {...field}
                    isClearable={false}
                    theme={selectThemeColors}
                    isMulti
                    name="colors"
                    options={options}
                    className="react-select"
                    classNamePrefix="select"
                  />
                </Fragment>
              );
            }}
          />
        </Col>
      </Row>
    </Form>
  );
};

export default OrderProductForm;
