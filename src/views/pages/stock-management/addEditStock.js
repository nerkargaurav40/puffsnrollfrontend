import { React, Fragment, useState, useEffect } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";

import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
  FormFeedback,
  Form,
} from "reactstrap";
import { User, Check, X, Eye } from "react-feather";
const addEditStock = (props) => {
  const { isOpen, setOpen, updateData, rawProductsList } = props;
  const {
    control,
    setError,
    clearErrors,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    watch,
    reset,
  } = useForm({});

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [stock, setStock] = useState("");
  const [variants, setVariants] = useState([]);
  const CloseBtn = (
    <X className="cursor-pointer" size={15} onClick={() => setOpen(!open)} />
  );
  const onSubmit = (data) => {
    console.log(data);
    const productId = parseInt(data.product);
    const expDate = data.ExpiryDate;
    const BillingDate = data.BillingDate;
    // const batchNo = data.batchNo;
    const stockKeys = Object.entries(data).filter(([key]) => key.startsWith("stock_"));
    let formattedData = [];
  if (stockKeys.length > 0) {
    formattedData = stockKeys.map(([key, value]) => ({
      product: productId,
      ExpiryDate: expDate,
      BillingDate: BillingDate,
      // batchNo: batchNo,
      stock: parseInt(value),
      variant: parseInt(key.replace("stock_", "")),
    }));
  } else if ('stock' in data) {
    // Fallback for single stock field
    formattedData = [{
      product: productId,
      ExpiryDate: expDate,
      BillingDate: BillingDate,
      // batchNo: batchNo,
      stock: parseInt(data.stock),
      variant: null, // or some default variant ID
    }];
  }
 
    console.log("Form Data Submitted", formattedData);
    console.log(data.uid);
    if (data?.uid) {
     
      try {
        useJwt
        .updatestock(data?.uid, formattedData)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
      } catch (error) {
        console.log(error);
        
      }
      
    } else {
     
      useJwt
        .addStock(formattedData)
        .then((res) => {
          if (res.status === 201) {
            location.reload();
          }
        })
        .catch((err) => {});
    }
  };
  const handleEditeData = async (data) => {
    try {
      return data;
    } catch (e) {
      throw e;
    }
  };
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
  useEffect(() => {
    if (updateData && Object.keys(updateData).length > 0) {
      handleEditeData(updateData)
        .then((data) => {
          reset({ ...data });
          console.log(data);

          setSelectedProduct(data.product);
          const selectedProductData = rawProductsList.find(
            (product) => product.id == data.product
          );
          const selectedVariant = selectedProductData?.variants.find(
            (variant) => variant.id == data.variant
          );

          setVariants(selectedVariant ? [selectedVariant] : []); // wrap it in array

          if (selectedVariant) {
            setValue(`stock_${selectedVariant.id}`, data.stock);
          }
        })
        .catch((e) => {
          console.log({ e });
        });
    }
    return () => {
      reset();
    };
  }, [updateData, isOpen, reset]);

  return (
    <Fragment>
      <Modal isOpen={isOpen} className="modal-dialog-centered modal-lg">
        <ModalHeader
          className="bg-transparent"
          toggle={() => setOpen()}
        ></ModalHeader>
        <ModalBody className="px-sm-5 mx-50 pb-5">
          <div className="text-center mb-2">
            <h1 className="mb-1"> Stock Info</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={12} xs={12}>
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
                <Row>
                  <Col md={12}>
                    <Label className="form-label" for="variants">
                      Select Stock for Variants{" "}
                      <span className="text-danger">*</span>
                    </Label>
                    {variants.map((variant) => (
                      <div key={variant.id}>
                        <Label for={`stock_${variant.id}`}>
                          {`Weight: ${variant.weight}-${variant.unit}, Price: ₹${variant.price}`}
                        </Label>
                        <Controller
                          control={control}
                          name={`stock_${variant.id}`}
                          render={({ field }) => (
                            <Input
                              {...field}
                              type="text"
                              id={`stock_${variant.id}`}
                              placeholder="Enter Stock"
                            />
                          )}
                        />
                      </div>
                    ))}
                  </Col>
                </Row>
              ) : (
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="nameMulti">
                    Stock Quantity
                  </Label>
                  <Controller
                    control={control}
                    name="stock"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="stock"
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
              )}
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="ExpiryDate">
                    Expiry Date
                  </Label>
                  <Controller
                    control={control}
                    name="ExpiryDate"
                    rules={{
                      required: "Expiry date is required",
                      
                    }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="date"
                          invalid={!!fieldState?.error}
                          id="ExpiryDate"
                         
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
                  <Label className="form-label" for="BillingDate">
                    Billing Date
                  </Label>
                  <Controller
                    control={control}
                    name="BillingDate"
                    rules={{
                      required: "Billing date is required",
                      
                    }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="date"
                          invalid={!!fieldState?.error}
                          id="BillingDate"
                         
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

                {/* <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="batchNo">
                    Batch No
                  </Label>
                  <Controller
                    control={control}
                    name="batchNo"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="batchNo"
                          
                        />
                        {fieldState?.error && (
                          <small className="text-danger">
                            {fieldState?.error.message}
                          </small>
                        )}
                      </Fragment>
                    )}
                  />
                </Col> */}

              <Col xs={12} className="text-center mt-2 pt-50">
                <Button
                  type="submit"
                  className="me-1"
                  color="primary"
                  // onClick={() => clearErrors()}

                  // onClick={() => alert("HI IQBAL")}
                >
                  Submit
                </Button>
                <Button
                  type="reset"
                  color="secondary"
                  outline
                  onClick={() => setShow(false)}
                >
                  Discard
                </Button>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </Fragment>
  );
};

export default addEditStock;
