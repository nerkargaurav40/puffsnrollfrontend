import React, { Fragment } from "react";

import { Card, CardBody, CardHeader, Col, Input, Label, Row } from "reactstrap";

// ** Third Party Components
import Flatpickr from "react-flatpickr";
import Select from "react-select";
import { Controller } from "react-hook-form";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";

// ** Utils
import { selectThemeColors } from "@utils";
import { Calendar } from "react-feather";

const InventryDetails = (props) => {
  const { control } = props;
  return (
    <Card>
      <CardHeader className="border-bottom mb-1">
        <h3 className="text-uppercase text-primary fw-bolder">
          transfer info
        </h3>
      </CardHeader>
      <CardBody>
        <Row>
          <Col sm="6" md="4" lg="3" className="mb-1">
            <Label>Source outlet</Label>
            <Controller
              control={control}
              name=""
              render={({ field, fieldState }) => (
                <Fragment>
                  <Select
                    {...field}
                    theme={selectThemeColors}
                    className="react-select"
                    classNamePrefix="select"
                    placeholder="Status"
                    // defaultValue={colourOptions[0]}
                    // options={colourOptions}
                    isClearable={false}
                  />
                  {fieldState?.error && (
                    <small>{fieldState?.error?.message}</small>
                  )}
                </Fragment>
              )}
            />
          </Col>
          <Col sm="6" md="4" lg="3" className="mb-1">
            <Label>Destination outlet</Label>
            <Controller
              control={control}
              name=""
              render={({ field, fieldState }) => (
                <Fragment>
                  <Select
                    {...field}
                    theme={selectThemeColors}
                    className="react-select"
                    classNamePrefix="select"
                    placeholder="Status"
                    // defaultValue={colourOptions[0]}
                    // options={colourOptions}
                    isClearable={false}
                  />
                  {fieldState?.error && (
                    <small>{fieldState?.error?.message}</small>
                  )}
                </Fragment>
              )}
            />
          </Col>
          <Col sm="6" md="4" lg="3" className="mb-1">
            <Label>Refrence #</Label>
            <Controller
              control={control}
              name=""
              render={({ field, fieldState }) => (
                <Fragment>
                  <Input {...field} type="text" disabled />
                  {fieldState?.error && (
                    <small>{fieldState?.error?.message}</small>
                  )}
                </Fragment>
              )}
            />
          </Col>
          <Col sm="6" md="4" lg="3" className="mb-1">
            <Label>
              <Calendar size={10} /> Date
            </Label>
            <Controller
              control={control}
              name=""
              render={({ field, fieldState }) => (
                <Fragment>
                  <Flatpickr
                    className="form-control"
                    placeholder="Date"
                    id="default-picker"
                    value={new Date()}
                    disabled={true}
                    options={{
                      maxDate: new Date(),
                    }}
                  />
                  {fieldState?.error && (
                    <small>{fieldState?.error?.message}</small>
                  )}
                </Fragment>
              )}
            />
          </Col>
        </Row>
      </CardBody>
    </Card>
  );
};

export default InventryDetails;
