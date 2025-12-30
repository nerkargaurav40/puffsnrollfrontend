import React, { Fragment, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Badge,
  Button,
  Card,
  CardBody,
  Col,
  Form,
  FormFeedback,
  Input,
  InputGroup,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";
import { format } from "date-fns";
import useJwt from "@src/auth/jwt/useJwt";
import toast from "react-hot-toast";
import { useLocation, Navigate, useNavigate } from "react-router-dom";
import Select, { components } from "react-select";

// ** Reactstrap Imports
import { selectThemeColors } from "@utils";
import { Plus, Check, X } from "react-feather";
import classNames from "classnames";
import { Table } from "reactstrap";
// ** Custom Options Component
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);

const schemeType = [
  { value: "hour", label: "Hour Based" },
  { value: "date", label: "Date Range" },
  { value: "quantity", label: "Quantity Based" },
];


function AddScheme() {
    const navigate = useNavigate();
    const location = useLocation();
    const { productId, rawProductsList } = location.state || {};
    console.log(rawProductsList);
    const [variants, setVariants] = useState([]);
    const [pamount, setPamount] = useState(0);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const {
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        setError,
        formState: { errors },
        clearErrors,
    } = useForm({});

    const handleProductChange = (e) => {
    const productId = e.target.value;
    setSelectedProduct(productId);

    // Find the selected product and its variants
    const selectedProductData = rawProductsList.find(
      (product) => product.id == productId
    );
    setVariants(selectedProductData ? selectedProductData.variants : []);

    // Reset variant stock values in the form
    /* selectedProductData?.variants.forEach((variant) => {
      setValue(`stock_${variant.id}`, "");
    }); */
  };
    
    const onSubmit = async (data) => {}
  return (
    <Card>
        <CardBody>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                    
                    <Col md="12" sm="12" className="mb-1">
                        <Label className="form-label" for="schemeType">
                            Scheme Type
                        </Label>
                        <Controller
                            control={control}
                            name="schemeType"
                            rules={{ required: true }}
                            render={({ field, fieldState }) => (
                            <Fragment>
                                <Input
                                {...field}
                                type="select"
                                invalid={!!fieldState?.error}
                                id="schemeType"
                                onChange={(e) => {
                                    field.onChange(e.target.value);
                                    // {{debugger}}
        
                                    if (e.target.value) {
                                    const selectedScheme = schemeType.find(
                                        (scheme) => scheme.value == e.target.value
                                    );
                                    setValue(
                                        "schemeType",
                                        selectedScheme
                                        ? selectedScheme.value
                                        : 0
                                    );
                                    //handleOutletPercentAndMrp();
                                    } else {
                                    // Handle case where no value is selected (optional)
        
                                    setValue("schemeType", "");
                                   
                                    }
                                }}
                                >
                                <option value="">Select</option>
                                {schemeType.map((op) => (
                                    <option key={op.value} value={op.value}>
                                    {op.label}
                                    </option>
                                ))}
                                </Input>
                                {fieldState?.error && (
                                <small className="text-danger">
                                    {fieldState?.error.message}
                                </small>
                                )}
                            </Fragment>
                            )}
                        />
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="start_time">
                            Offer Start Time
                        </Label>
                        <Controller
                            control={control}
                            name="start_time"
                            rules={{ required: false }}
                            render={({ field, fieldState }) => (
                            <Fragment>
                                <Input
                                {...field}
                                type="time"
                                invalid={!!fieldState?.error}
                                id="start_time"
                                />
                                {fieldState?.error && (
                                <small className="text-danger">
                                    {fieldState?.error.message}
                                </small>
                                )}
                            </Fragment>
                            )}
                        />
                    </Col>

                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="end_time">
                            Offer End Time
                        </Label>
                        <Controller
                            control={control}
                            name="end_time"
                            rules={{ required: false }}
                            render={({ field, fieldState }) => (
                            <Fragment>
                                <Input
                                {...field}
                                type="time"
                                invalid={!!fieldState?.error}
                                id="end_time"
                                />
                                {fieldState?.error && (
                                <small className="text-danger">
                                    {fieldState?.error.message}
                                </small>
                                )}
                            </Fragment>
                            )}
                        />
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="start_date">
                            Offer Start Date
                        </Label>
                        <Controller
                            control={control}
                            name="start_date"
                            rules={{ required: false }}
                            render={({ field, fieldState }) => (
                            <Fragment>
                                <Input
                                {...field}
                                type="date"
                                min={format(new Date(), "yyyy-MM-dd")}
                                invalid={!!fieldState?.error}
                                id="start_date"
                                />
                                {fieldState?.error && (
                                <small className="text-danger">
                                    {fieldState?.error.message}
                                </small>
                                )}
                            </Fragment>
                            )}
                        />
                    </Col>
                    <Col md="6" sm="12" className="mb-1">
                        <Label className="form-label" for="end_date">
                            Offer End Date
                        </Label>
                        <Controller
                            control={control}
                            name="end_date"
                            rules={{ required: false }}
                            render={({ field, fieldState }) => (
                            <Fragment>
                                <Input
                                {...field}
                                type="date"
                                min={format(new Date(), "yyyy-MM-dd")}
                                invalid={!!fieldState?.error}
                                id="end_date"
                                />
                                {fieldState?.error && (
                                <small className="text-danger">
                                    {fieldState?.error.message}
                                </small>
                                )}
                            </Fragment>
                            )}
                        />
                    </Col>
                    <Col md={12} xs={12} className="mb-1">
                        <Label className="form-label" for="first_name">
                        Select Products <span className="text-danger">*</span>
                        </Label>
                        <Controller
                        control={control}
                        name="product"
                        rules={{ required: "This Field is Required" }}
                        render={({ field }) => {
                            const options = rawProductsList.map((product) => ({
                            label: product.productName,
                            value: product.id,
                            }));

                            return (
                            <Select
                                {...field}
                                options={options}
                                placeholder="Select Product"
                                value={options.find((opt) => opt.value === field.value)}
                                onChange={(selected) => {
                                field.onChange(selected.value); // update form value
                                handleProductChange({ target: { value: selected.value } }); // update UI
                                }}
                                isClearable
                            />
                            );
                        }}
                        />
                        {errors.product && (
                        <FormFeedback>Please enter product name</FormFeedback>
                        )}
                    </Col>
                    {variants.length > 0 ? (
                    <Col md="3" sm="12" className="mb-1">
                        <Label className="form-label" for="product_varient">
                            Select Product Variants <span className="text-danger">*</span>
                        </Label>
                        <Controller 
                            control={control}
                            name="productVarient"
                            //rules={{required: "This Field is Required"}}
                            render={({field}) => {
                                const options = variants.map((variant) => ({
                                label:  `Weight: ${variant.weight}-${variant.unit}, Price: ₹${variant.price}`,
                                value: variant.id,
                                }));
                                return (
                                <Select
                                    {...field}
                                    options={options}
                                    placeholder="Select Product"
                                    value={options.find((opt) => opt.value === field.value)}
                                    onChange={(selected) => {
                                    field.onChange(selected.value); // update form value
                                    handleProductChange({ target: { value: selected.value } }); // update UI
                                    }}
                                    isClearable
                                />
                                );
                            }}
                        />
                        {errors.productVarient && (<FormFeedback>Please select product varient</FormFeedback>)}

                    </Col>
                    ):null}
                    <Col md="3" sm="12" className="mb-1">
                        <Label className="form-label" for="buy_qty">Buy Qty <span className="text-danger">*</span></Label>
                        <Controller 
                            control={control}
                            name="buy_qty"
                            rules={{ required: "This Field is Required" }}
                            render={({field, fieldState}) => (
                              <Fragment>
                                <Input 
                                {...field}
                                type="text"
                                invalid={!!fieldState?.error}
                                id="buy_qty"
                                />
                                {fieldState?.error && (
                                    <small className="text-danger">
                                        {fieldState?.error.message}
                                    </small>
                                )}

                              </Fragment>  
                            )}
                        />
                    </Col>
                    <Col md="3" sm="12" className="mb-1">
                        <Label className="form-label" for="get_qty">Get Qty <span className="text-danger">*</span></Label>
                        <Controller 
                            control={control}
                            name="get_qty"
                            rules={{ required: "This Field is Required" }}
                            render={({field, fieldState}) => (
                              <Fragment>
                                <Input 
                                {...field}
                                type="text"
                                invalid={!!fieldState?.error}
                                id="get_qty"
                                />
                                {fieldState?.error && (
                                    <small className="text-danger">
                                        {fieldState?.error.message}
                                    </small>
                                )}

                              </Fragment>  
                            )}
                        />
                    </Col>
                    <Col md="3" sm="12" className="mb-1">
                        <Label className="form-label" for="min_amount">Amount <span className="text-danger">*</span></Label>
                        <Controller 
                            control={control}
                            name="min_amount"
                            rules={{ required: "This Field is Required" }}
                            render={({field, fieldState}) => (
                              <Fragment>
                                <Input 
                                {...field}
                                type="text"
                                invalid={!!fieldState?.error}
                                id="min_amount"
                                />
                                {fieldState?.error && (
                                    <small className="text-danger">
                                        {fieldState?.error.message}
                                    </small>
                                )}

                              </Fragment>  
                            )}
                        />
                    </Col>
                </Row>
            </Form>
        </CardBody>
    </Card>
        
  )
}

export default AddScheme