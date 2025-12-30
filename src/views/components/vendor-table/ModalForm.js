import React, { Fragment, useEffect, useState } from "react";

//** Icon */
import { Check, X } from "react-feather";

// ** Third Party Components
import useJwt from "@src/auth/jwt/useJwt";

import Select, { components } from "react-select";

// ** Reactstrap Imports
import { selectThemeColors } from "@utils";
import { Plus } from "react-feather";

import { Controller, useForm } from "react-hook-form";
import {
  Badge,
  Button,
  Col,
  Form,
  FormFeedback,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
} from "reactstrap";

import toast from "react-hot-toast";

// ** Utils
import { isObjEmpty } from "@utils";
import classNames from "classnames";
import AddProductModal from "./AddProductModal";

const CustomLabel = ({ htmlFor }) => {
  return (
    <Label className="form-check-label" htmlFor={htmlFor}>
      <span className="switch-icon-left">
        <Check size={14} />
      </span>
      <span className="switch-icon-right">
        <X size={14} />
      </span>
    </Label>
  );
};

const ModalForm = (props) => {
  //**props data */
  const {
    isOpen,
    toggle,
    editRow,
    supplyTypeList,
    accountTypeList,
    rawProductsList,
    showVendorList,
    handlClose,
    setProductType,
  } = props;

  const [imagePreview, setImagePreview] = useState(null);

  //** form Hooks */
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
    setValue,
    getValues,
    setError,
  } = useForm({ defaultValues: { isGSTApplicable: false, productId: [] } });

  //** states */
  const [open, setOpen] = useState(false);
  const handleFileChange = (e, onChange) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
    onChange(e.target.files);
  };
  //** handle add product */
  const toggleAddProduct = (addedProduct = {}) => {
    if (!isObjEmpty(addedProduct)) {
      const values = getValues("productID") ? getValues("productID") : [];

      values.unshift({
        value: addedProduct.id,
        label: addedProduct.productName,
        ...addedProduct,
      });

      setValue("productID", values);
    }

    setOpen(!open);
  };

  const OptionComponent = ({ data, ...props }) => {
    if (data.type === "button") {
      return (
        <Button
          className="text-start rounded-0 px-50"
          color={data.color}
          block
          onClick={() => toggleAddProduct()}
        >
          <Plus className="font-medium-1 me-50" />
          <span className="align-middle">{data.label}</span>
        </Button>
      );
    } else {
      return <components.Option {...props}> {data.label} </components.Option>;
    }
  };

  useEffect(() => {
    if (watch("productID")) {
      console.log(watch("productID"));
    }
  }, [watch("productID")]);

  const onSubmit = async (data) => {
    console.log(data);
    delete data.products;
    const formData = new FormData();
    const arr = [];
    if (watch("productID")) {
      data.productID = data.productID.map((p) => p.value);
      arr.push(data.productID);
    }
    if (data.productID) {
      formData.append("products", JSON.stringify(data.productID));
    }
    console.log(arr);
    console.log(data.productID);
    console.log(JSON.stringify(data.productID));

    //formData.append("productId", data.productID);

    if (props?.hide) {
      formData.append("vendorSupplyType", 2);
    }
    Object.keys(data).map((key) => {
      if (key == "foodLicenseImage" && data[key]?.[0])
        formData.append(key, data[key][0]);
      else if (key == "gstImage" && data[key]?.[0])
        formData.append(key, data[key][0]);
      else if (key == "isGSTApplicable" && !data[key])
        formData.append(key, false);
      else if (data[key]) formData.append(key, data[key]);
    });

    if (data.uid) {
      formData.append("uid", data.uid);
    }

    /* for (const pair of formData.entries()) {
      console.log(pair[0] + ', ' + pair[1]);
    }
    
    console.log("form data: " + formData); */

    let responseData;

    try {
      if (data.uid) {
        const { data1 } = await useJwt.updateVendor(data.uid, formData);
        responseData = data1;
        //handlClose(data)
      } else {
        console.log(formData);

        const { data } = await useJwt.addVendor(formData);
        responseData = data;
        //handlClose(data)
      }

      if (props?.close) {
        props.close(responseData);
      } else {
        /* await useJwt.vendorProduct({
          productID: data.productID,
          vendorID: responseData.id,
        }); */
      }
      toggle();
      toast.success("Vendor Created SuccessFully");
      location.reload();
    } catch (e) {
      console.log(e);
      toast.error("Unable to create vendor ");
    }
  };

  const renderSuplyList = supplyTypeList.map((el) => (
    <option key={el.id} value={el.id}>
      {el.supplyTypeName}
    </option>
  ));
  const renderAccountType = accountTypeList.map((el) => (
    <option key={el.id} value={el.id}>
      {el.accountTypeName}
    </option>
  ));

  useEffect(() => {
    if (editRow && !isObjEmpty(editRow)) {
      const data = { ...editRow };

      setProductType(data?.vendorSupplyType);
      if (data?.products) {
        data.productID = data.products.map((product) => ({
          ...product,
          label: product.productName,
          value: product.id,
        }));
      }

      reset(data);
    } else reset({});
    setImagePreview(editRow?.gstImage);
  }, [reset, editRow]);

  const imageUploadedUrl = (value) => {
    if (value && typeof value == "string") {
      return <Badge></Badge>;
    }
  };

  return (
    <Modal isOpen={isOpen} className={"modal-lg modal-dialog-centered"}>
      <ModalHeader toggle={() => toggle()}></ModalHeader>
      <ModalBody>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="nameMulti">
                Company Name
              </Label>
              <Controller
                control={control}
                name="companyName"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="companyName"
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
            {!props?.hide ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="vendorSupplyType">
                  Vendor Supply Type
                </Label>
                <Controller
                  control={control}
                  name="vendorSupplyType"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          // {{debugger}}
                          setProductType(e.target.value);
                        }}
                      >
                        <option value="">Select</option>

                        <option value="2">Non Finished Goods</option>
                        <option value="1">Finished Goods</option>
                        {/* {renderSuplyList} */}
                      </Input>

                      {fieldState?.error?.message && (
                        <small className="text-danger">
                          {fieldState.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}

            {/* {!props?.hideSelectProduct ? ( */}
            {!props?.hide ? (
              <Col md="12" sm="12" className={classNames("mb-1")}>
                <Label>Select Products</Label>
                <Controller
                  control={control}
                  name="productID"
                  /* rules={{ required: true }} */
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Select
                        {...field}
                        className={classNames("react-select", {
                          "is-invalid": !!fieldState?.error,
                        })}
                        classNamePrefix="select"
                        id="label"
                        isClearable
                        isMulti
                        options={rawProductsList}
                        theme={selectThemeColors}
                        components={{
                          Option: OptionComponent,
                        }}
                      />
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* ) : null} */}

            {watch("vendorSupplyType") == "1" ? (
              <Fragment>
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="lastNameMulti">
                    FSSAI No
                  </Label>
                  <Controller
                    control={control}
                    name="vendorFSSAINo"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="vendorFSSAINo"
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
                <Col md={6} xs={12}>
                  <Label className="form-label" for="foodLicenseImage">
                    FSSAI No Image <span className="text-danger">*</span>
                  </Label>
                  <Controller
                    name="foodLicenseImage"
                    control={control}
                    rules={{
                      required: "This Field is Required",
                    }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          type="file"
                          id="foodLicenseImage"
                          onChange={(e) => field.onChange(e.target.files)}
                          invalid={!!fieldState?.error}
                        />
                        {fieldState?.error && (
                          <FormFeedback>
                            {fieldState?.error?.message}
                          </FormFeedback>
                        )}
                      </Fragment>
                    )}
                  />
                </Col>
              </Fragment>
            ) : null}

            <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="contactPersonName">
                Contact Person Name
              </Label>
              <Controller
                control={control}
                name="contactPersonName"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="contactPersonName"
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
              <Label className="form-label" for="phoneNo">
                Phone
              </Label>
              <Controller
                control={control}
                name="phoneNo"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="phoneNo"
                      maxLength="10"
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
              <Label className="form-label" for="email">
                Email
              </Label>
              <Controller
                control={control}
                name="email"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="email"
                      invalid={!!fieldState?.error}
                      id="email"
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
            <Col md="12" sm="12" className="mb-1">
              <Label className="form-label" for="isGSTApplicable">
                Is GST Applicable
              </Label>
              <Controller
                control={control}
                name="isGSTApplicable"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <div className="form-switch form-check-primary">
                      <Input
                        {...field}
                        type="switch"
                        id="isGSTApplicable"
                        name="icon-primary"
                        defaultChecked={field.value}
                      />
                      <CustomLabel htmlFor="isGSTApplicable" />
                    </div>
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </Col>

            {watch("isGSTApplicable") ? (
              <Fragment>
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="gstNumber">
                    GST No
                  </Label>
                  <Controller
                    control={control}
                    name="gstNumber"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="gstNumber"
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
                <Col md={6} xs={12}>
                  <Label className="form-label" for="gstImage">
                    GST Image <span className="text-danger">*</span>
                  </Label>
                  <Controller
                    name="gstImage"
                    control={control}
                    rules={{
                      required: "This Field is Required",
                    }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          type="file"
                          id="gstImage"
                          /* onChange={(e) => field.onChange(e.target.files)} */
                          onChange={(e) => handleFileChange(e, field.onChange)}
                          invalid={!!fieldState?.error}
                        />
                        {fieldState?.error && (
                          <FormFeedback>
                            {fieldState?.error?.message}
                          </FormFeedback>
                        )}
                        {imagePreview && (
                          <div className="mt-2">
                            <img
                              src={imagePreview}
                              alt="GST Preview"
                              style={{ maxWidth: "100%", maxHeight: "200px" }}
                            />
                          </div>
                        )}
                      </Fragment>
                    )}
                  />
                </Col>
              </Fragment>
            ) : null}

            <Col sm="12" className="my-1">
              <h6>Bank Details</h6>
            </Col>
            <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="bankName">
                Bank Name
              </Label>
              <Controller
                control={control}
                name="bankName"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      id="bankName"
                      invalid={!!fieldState?.error}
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
              <Label className="form-label" for="accNo">
                Account No
              </Label>
              <Controller
                control={control}
                name="accNo"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      id="accNo"
                      invalid={!!fieldState?.error}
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
              <Label className="form-label" for="typeOfAcc">
                Type of Account
              </Label>
              <Controller
                control={control}
                name="typeOfAcc"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="select"
                      id="typeOfAcc"
                      invalid={!!fieldState?.error}
                    >
                      <option value=""> Select</option>
                      {renderAccountType}
                    </Input>
                  </Fragment>
                )}
              />
            </Col>
            <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="ifscCode">
                IFSC Code
              </Label>
              <Controller
                control={control}
                name="ifscCode"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      id="ifscCode"
                      invalid={!!fieldState?.error}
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
              <Label className="form-label" for="accHolderName">
                Account Holder Name
              </Label>
              <Controller
                control={control}
                name="accHolderName"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      id="accHolderName"
                      invalid={!!fieldState?.error}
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
              <Label className="form-label" for="upiID">
                UPI ID
              </Label>
              <Controller
                control={control}
                name="upiID"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      id="upiID"
                      invalid={!!fieldState?.error}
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

            <Col sm="12">
              <div className="d-flex">
                <Button className="me-1" color="primary" type="submit">
                  Submit
                </Button>
                <Button outline color="secondary" type="reset">
                  Reset
                </Button>
              </div>
            </Col>
          </Row>
        </Form>
      </ModalBody>

      <AddProductModal
        isOpen={open}
        toggle={toggleAddProduct}
        showVendorList={showVendorList}
      />
    </Modal>
  );
};

export default ModalForm;
