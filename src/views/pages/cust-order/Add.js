import React, { Fragment, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Badge,
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  Card,
  CardBody,
  Col,
  Form,
  Input,
  InputGroup,
  InputGroupText,
  CardHeader,
  CardTitle,
  Label,
  Row,
  ListGroup,
  ListGroupItem,
} from "reactstrap";
import { FileText, X, DownloadCloud, Eye } from "react-feather";
import Select from "react-select";
import { selectThemeColors } from "@utils";
//** File Uploader */
import FileUploader from "../../components/product-list/FileUploader";
import { useDropzone } from "react-dropzone";
import useJwt from "@src/auth/jwt/useJwt";
import toast from "react-hot-toast";
import { useLocation, Navigate, useNavigate } from "react-router-dom";
import classNames from "classnames";
import { Table } from "reactstrap";
// ** Custom Options Component
import "@styles/react/libs/file-uploader/file-uploader.scss";
import CustomerButton from "../pos/point-of-sale/CustomerButton";
import CustomerDetails from "../pos/point-of-sale/CustomerDetails";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);
function Add() {
  const {
    control: orderControl,
    handleSubmit: handleOrderSubmit,
    reset: resetOrder,
    formState: { errors: orderErrors },
    getValues, // <-- get current form values
    setValue, // <-- update values programmatically
    clearErrors,
  } = useForm({
    defaultValues: {
      total_amount: "",
      discount_per: "",
      discount_value: "",
      advanced_payment: "",
      final_amount: "",
      remaining_amount: "",
     
    },
  });

  const {
    control: customerControl,
    handleSubmit: handleCustomerSubmit,
    reset: resetCustomer,
    formState: { errors: customerErrors },
  } = useForm();
  const [files, setFiles] = useState([]);
  const [previousFile, setPreviousFile] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [customer, setCustomer] = useState([]);
  const [walkinCustomer, setWalkinCustomer] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [totalPayment, setTotalPayment] = useState(0);
  const [remainingAmt, setRemainingAmt] = useState(0);
  const [discountVal, setDiscountVal] = useState("");
  const [subTotal, setSubTotal] = useState("");
  const [discountTotal, setDiscountTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("");
  
  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };
  const { getRootProps, getInputProps } = useDropzone({
    multiple: true,
    onDrop: (acceptedFiles) => {
      const mappedFiles = acceptedFiles.map((file) => Object.assign(file));
      const updatedFiles = [...files, ...mappedFiles]; 
      setFiles(updatedFiles);

      clearErrors("productImage");
      
      setValue("productImage", updatedFiles);

    },
  });

  const renderFilePreview = (file) => {
    if (typeof file != "string" && file.type.startsWith("image")) {
      return (
        <img
          className="rounded"
          alt={file.name}
          src={URL.createObjectURL(file)}
          height="28"
          width="28"
        />
      );
    } else if (typeof file == "string") {
      return (
        <img
          className="rounded"
          alt={"uploade.img"}
          src={file}
          height="28"
          width="28"
        />
      );
    } else {
      return <FileText size="28" />;
    }
  };

  const handleRemoveFile = (fileToRemove) => {
    const updatedFiles = files.filter(
      (file) =>
        file.name !== fileToRemove.name || file.size !== fileToRemove.size
    );
    setFiles(updatedFiles);
    console.log(updatedFiles);

    // If no files are left, clear form value
    if (updatedFiles.length === 0) {
      setValue("productImage", null);
    } else {
      setValue("productImage", updatedFiles); // Or adjust if multiple files allowed
    }
  };

  const renderFileSize = (size) => {
    if (Math.round(size / 100) / 10 > 1000) {
      return `${(Math.round(size / 100) / 10000).toFixed(1)} mb`;
    } else {
      return `${(Math.round(size / 100) / 10).toFixed(1)} kb`;
    }
  };

  const fileList = files.map((file, index) => (
    <ListGroupItem
      key={`${file.name}-${index}`}
      className="d-flex align-items-center justify-content-between"
    >
      <div className="file-details d-flex align-items-center">
        <div className="file-preview me-1">{renderFilePreview(file)}</div>
        <div>
          <p className="file-name mb-0">{file.name}</p>
          <p className="file-size mb-0">{renderFileSize(file.size)}</p>
        </div>
      </div>
      <Button
        color="danger"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => handleRemoveFile(file)}
      >
        <X size={14} />
      </Button>
    </ListGroupItem>
  ));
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
  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };
  async function getAllCustomer() {
    try {
      const { data } = await useJwt.getAllUser();
      setCustomer(data);
    } catch (e) {}
  }
  const setWalkin = () => {
    setSelectedCustomer(walkinCustomer[0]);
  };
  async function getWalkinCustomer() {
    try {
      const { data } = await useJwt.getWalkinUser("?is_walkin=1");
      if (!data || data.length === 0) {
        setWalkinCustomer([
          {
            id: 35,
            email: "walkin@gmail.com",
            outletName: null,
            food_license: null,
            shopactImage: null,
            waterConnectionImage: null,
            bankPassbookImage: null,
            partnershipDeed: null,
            first_name: "Walkin",
            last_name: "User",
            mobile: "1234567899",
            role: "customer",
            user_type: 7,
            Address: "NA",
            created_by: 1,
            uid: "306dacbc-2c35-45f6-959d-0ca94c8d58c6",
            is_employee: false,
            cod: false,
            discount: false,
            gstno: null,
            fssaino: null,
          },
        ]);
      } else {
        setWalkinCustomer(data);
      }
    } catch (e) {}
  }
  useEffect(() => {
    getAllCustomer();
    getWalkinCustomer();
  }, []);
  const navigate = useNavigate();
  const { state } = useLocation();
  const onCustomerSubmit = async (data) => {
    try {
      const formData = new FormData();

      Object.keys(data).map((key) => {
        if (data[key]) formData.append(key, data[key]);
      });
      formData.append("password", "123456");

      formData.append("user_type", 7);
      const resData = await useJwt.addUser(formData);
      console.log(resData);
      if (resData && resData.data) {
        console.log(resData);

        setSelectedCustomer(resData.data);
        toggleModal();
      } else {
        console.log("hi ===> " + resData);
        alert("Error: " + resData.data);
      }
      //setSelectedCustomer(resData.data);
      //toggleModal();
    } catch (error) {
      if (error.response && error.response.data) {
        const errorData = error.response.data;

        // Check if error contains 'mobile' field
        if (errorData.mobile && Array.isArray(errorData.mobile)) {
          alert(errorData.mobile[0]); // Display first error message
        } else if (errorData.email && Array.isArray(errorData.email)) {
          alert(errorData.email[0]); // Display first error message
        } else {
          alert("An error occurred. Please check your input.");
        }
      } else {
        alert("Something went wrong. Please try again.");
      }
    }
  };

  const onOrderSubmit = async (orderData) => {
  
    try {
      const hasImages =
        orderData?.hasOwnProperty("productImage") &&
        Array.isArray(orderData.productImage) &&
        orderData.productImage.length > 0;

      const jsonPayload = {
        ...orderData,
        user: selectedCustomer.id,
        //final_amount: parseFloat(orderData.subTotal),
        is_discount: true,
        /* order_delivery: orderData.deliveryDate,
        order_delivery_time: orderData.deliveryTime,
        pickup_location: orderData.pickupLocation, */
        //discountTotal: parseFloat(orderData.discountTotal),
        //remaining_amount: parseFloat(orderData.remaining_amount),
        //subTotal: parseFloat(orderData.subTotal),
        //discount_per: parseFloat(orderData.discountPercentage),
        //discount_value: parseFloat(orderData.discountTotal),
        /* payments: [
          {
            payment_amt: parseFloat(orderData.advanced_payment),
            payment_mode: parseInt(orderData.paymentMethod),
            cash_amt:
              orderData.paymentMethod === "4"
                ? parseFloat(orderData.cash_amt || 0)
                : orderData.paymentMethod === "2" ? parseFloat(orderData.advanced_payment):0,
            upi_amt:
              orderData.paymentMethod === "4"
                ? parseFloat(orderData.upi_amt || 0)
                : orderData.paymentMethod ==="3" ? parseFloat(orderData.advanced_payment):0,
            payment_date: new Date().toISOString().split("T")[0],
          },
        ], */
      };

      if (orderData?.paymentMethod !== undefined && orderData?.paymentMethod !== null) {
        jsonPayload.payments = [
          {
            //payment_amt: parseFloat(orderData.advanced_payment),
            payment_mode: parseInt(orderData.paymentMethod),
             cash_amt:
              orderData.paymentMethod === "4"
                ? parseFloat(orderData.cash_amt || 0)
                : orderData.paymentMethod === "2" ? parseFloat(orderData.advanced_payment):0,
            upi_amt:
              orderData.paymentMethod === "4"
                ? parseFloat(orderData.upi_amt || 0)
                : orderData.paymentMethod ===" 3" ? parseFloat(orderData.advanced_payment):0,
            payment_date: new Date().toISOString().split("T")[0],
          },
        ];
      }

      const { data } = await useJwt.createCustomOrder(jsonPayload);

      if (hasImages) {
        const formDataList = orderData.productImage.map((file) => {
         
          const formData = new FormData();
          formData.append("images", file); 
          return formData;
        });


        
          const result = await Promise.all(
            formDataList.map((formData) =>
              useJwt.uploadImageCustomOrder(data.order_id, formData)
            )
          );

        console.log("Upload result:", result);
      }

      toast.success("Order Created SuccessFully");
      navigate("/custom/order");

      // Perform order-specific logic here (like sending to API)
    } catch (error) {
      console.error("Order Submission Error:", error);
      alert(error?.message);
    }
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleTotalPaymentChange = (e, onChange) => {
    const total = parseFloat(e.target.value) || 0;
    onChange(total);
    recalculateValues(
      total,
      getValues("discount_per"),
      getValues("advanced_payment")
    );
  };

  const handleDiscountChange = (e) => {
    const discount = parseFloat(e.target.value) || 0;
    setDiscountVal(discount); // optional, if you still want to use local state
    setValue("discount_per", discount); // 🔥 This keeps form state in sync
    recalculateValues(
      getValues("total_amount"),
      discount,
      getValues("advanced_payment")
    );
  };

  const handleAdvanceChange = (e, onChange) => {
    const advance = parseFloat(e.target.value) || 0;
    onChange(advance);
    recalculateValues(
      getValues("total_amount"),
      getValues("discount_per"),
      advance
    );
  };

  const recalculateValues = (total, discount, advance) => {
    console.log("total ==> " + total);
    console.log("discount===>" + discount);
    console.log("advanced==>" + advance);

    const totalVal = parseFloat(total) || 0;
    const discountPercent = parseFloat(discount) || 0;
    const advanceAmt = parseFloat(advance) || 0;

    const discountAmt = (discountPercent / 100) * totalVal;
    const subTotalAmt = totalVal - discountAmt;
    const remaining = subTotalAmt - advanceAmt;

    console.log("discountAmt ==> " + discountAmt);
    console.log("subTotal ==> " + subTotalAmt);
    console.log("remaining ==> " + remaining);

    setDiscountTotal(discountAmt.toFixed(2));
    setSubTotal(subTotalAmt.toFixed(2));
    setRemainingAmt(remaining.toFixed(2));

    // Update form values
    setValue("discount_value", discountAmt.toFixed(2));
    setValue("final_amount", subTotalAmt.toFixed(2));
    setValue("remaining_amount", remaining.toFixed(2));
  };

  return (
    <>
      <Card>
        <CardBody>
          <div className="d-flex justify-content-center gap-1">
            <button className="btn btn-primary my-1 w-50" onClick={setWalkin}>
              Walkin Customer
            </button>
            <button className="btn btn-primary my-1 w-50" onClick={toggleModal}>
              Add Customer
            </button>
          </div>
          <Form onSubmit={handleOrderSubmit(onOrderSubmit)}>
            <Row>
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productType">
                  Search Customer No
                </Label>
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
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productType">
                  Search Customer Name
                </Label>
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
              {selectedCustomer.first_name ? (
                <Col md="12" sm="12" className="mb-1">
                  <h3>
                    {selectedCustomer.first_name} {selectedCustomer.last_name}
                  </h3>
                </Col>
              ) : (
                <h3>Please select customer first</h3>
              )}

              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="cake_name">
                  Cake Name
                </Label>
                <Controller
                  control={orderControl}
                  name="cake_name"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="cake_name"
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
                <Label className="form-label" for="weight">
                  Weight
                </Label>
                <Controller
                  control={orderControl}
                  name="weight"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="weight"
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
                <Label className="form-label" for="flavour">
                  Flavour
                </Label>
                <Controller
                  control={orderControl}
                  name="flavour"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="flavour"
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
                <Label className="form-label" for="descripation">
                  Descripation
                </Label>
                <Controller
                  control={orderControl}
                  name="descripation"
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="textarea"
                        invalid={!!fieldState?.error}
                        id="descripation"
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
                <Label className="form-label" for="order_delivery">
                  Delivery Date
                </Label>
                <Controller
                  control={orderControl}
                  name="order_delivery"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="date"
                        invalid={!!fieldState?.error}
                        id="order_delivery"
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
                <Label className="form-label" for="order_delivery_time">
                  Delivery Time
                </Label>
                <Controller
                  control={orderControl}
                  name="order_delivery_time"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="time"
                        invalid={!!fieldState?.error}
                        id="order_delivery_time"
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
                <Label className="form-label" for="pickup_location">
                  Pickup Location
                </Label>
                <Controller
                  control={orderControl}
                  name="pickup_location"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="pickup_location"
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
                <Label className="form-label" for="total_amount">
                  Total Payment
                </Label>
                <Controller
                  control={orderControl}
                  name="total_amount"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="total_amount"
                        onChange={(e) =>
                          handleTotalPaymentChange(e, field.onChange)
                        }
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
                <Label className="form-label" for="discount_per">
                  Discount Percentage
                </Label>
                <Controller
                  control={orderControl}
                  name="discount_per"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        id="discount_per"
                        type="text"
                        placeholder="Discount Percentage"
                        value={discountVal}
                        onChange={handleDiscountChange}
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
                <Label className="form-label" for="discount_value">
                  Discount Value
                </Label>
                <Controller
                  control={orderControl}
                  name="discount_value"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        value={discountTotal}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="discount_value"
                        readOnly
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
                <Label className="form-label" for="final_amount">
                  Sub Total
                </Label>
                <Controller
                  control={orderControl}
                  name="final_amount"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        value={subTotal}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="final_amount"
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
                <Label className="form-label" for="advanced_payment">
                  Advanced Payment
                </Label>
                <Controller
                  control={orderControl}
                  name="advanced_payment"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="advanced_payment"
                        onChange={(e) => handleAdvanceChange(e, field.onChange)}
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
                <Label className="form-label" for="remaining_amt">
                  Remaining Payment
                </Label>
                <Controller
                  control={orderControl}
                  name="remaining_amount"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        value={remainingAmt}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="remaining_amount"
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
              <div className="d-flex flex-column mb-1">
                <Label for="paymentMethod">Payment Method</Label>
                <Controller
                  control={orderControl}
                  name="paymentMethod"
                  rules={{ required: false }}
                  render={({ field, fieldState, onChange }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="paymentMethod"
                        onChange={(e) => {
                          /* onChange(e.target.value); */
                          setValue(e.target.name, e.target.value);
                          handlePaymentMethodChange(e);
                        }}
                      >
                        <option>Select Payment Method</option>
                        {/* <option value="1">Card</option> */}
                        <option value="2">Cash</option>
                        <option value="3">UPI</option>
                        <option value="4">Both</option>
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </div>
              {paymentMethod === "4" && (
                <>
                  <Col md="6" sm="12" className="mb-1">
                    <Label className="form-label" for="cash_amt">
                      Cash Amount
                    </Label>
                    <Controller
                      control={orderControl}
                      name="cash_amt"
                      rules={{ required: true }}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            {...field}
                            type="text"
                            invalid={!!fieldState?.error}
                            id="cash_amt"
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
                    <Label className="form-label" for="upi_amt">
                      UPI Amount
                    </Label>
                    <Controller
                      control={orderControl}
                      name="upi_amt"
                      rules={{ required: true }}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            {...field}
                            type="text"
                            invalid={!!fieldState?.error}
                            id="upi_amt"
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
                </>
              )}
              <Card>
                <CardHeader>
                  <CardTitle tag="h4">Image</CardTitle>
                </CardHeader>
                <CardBody>
                  <div
                    {...getRootProps({ className: "dropzone" })}
                    style={{ minHeight: "150px" }}
                  >
                    <input {...getInputProps()} />
                    <div className="d-flex align-items-center justify-content-center flex-column">
                      <DownloadCloud size={64} />
                      <h5>Drop Files here or click to upload</h5>
                      <p className="text-secondary">
                        Drop files here or click{" "}
                        <a href="/" onClick={(e) => e.preventDefault()}>
                          browse
                        </a>{" "}
                        thorough your machine
                      </p>
                    </div>
                  </div>
                  {files.length ? (
                    <Fragment>
                      <ListGroup className="my-2">{fileList}</ListGroup>
                      {/* <div className="d-flex justify-content-end">
                                    <Button
                                        className="me-1"
                                        color="danger"
                                        outline
                                        onClick={handleRemoveAllFiles}
                                    >
                                        Remove All
                                    </Button>
                                    <Button color="primary">Upload Files</Button>
                                    </div> */}
                    </Fragment>
                  ) : null}
                  {(typeof uploadedFile === "string" &&
                    uploadedFile.length > 0) ||
                  (previousFile && uploadedFile == null) ? (
                    <ListGroup className="my-2">
                      <ListGroupItem className="d-flex align-items-center justify-content-between">
                        <div className="file-details d-flex align-items-center">
                          <div className="file-preview me-1">
                            {renderFilePreview(
                              uploadedFile ? uploadedFile : previousFile
                            )}
                          </div>
                          <div>
                            <p className="file-name mb-0">last uploaded</p>
                            {/* <p className="file-size mb-0">{renderFileSize(file.size)}</p> */}
                          </div>
                        </div>
                        <Button
                          color="secondary"
                          outline
                          size="sm"
                          className="btn-icon"
                          onClick={() =>
                            window.open(
                              uploadedFile ? uploadedFile : previousFile,
                              "_blank"
                            )
                          }
                        >
                          <Eye size={14} />
                        </Button>
                      </ListGroupItem>
                    </ListGroup>
                  ) : null}
                </CardBody>
              </Card>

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
        </CardBody>
      </Card>
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>New Customer</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleCustomerSubmit(onCustomerSubmit)}>
            <div className="mb-1">
              <Label for="first_name">First Name *</Label>
              <Controller
                control={customerControl}
                name="first_name"
                defaultValue=""
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="first_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="last_name">Last Name *</Label>
              <Controller
                control={customerControl}
                name="last_name"
                defaultValue=""
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="last_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="mobile">Phone *</Label>
              <Controller
                control={customerControl}
                name="mobile"
                defaultValue=""
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="mobile"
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
            </div>
            <div className="mb-1">
              <Label for="email">Email *</Label>
              <Controller
                control={customerControl}
                name="email"
                defaultValue=""
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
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
            </div>
            <div className="mb-1">
              <Label for="Address">Address</Label>
              <Controller
                control={customerControl}
                name="Address"
                defaultValue=""
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="textarea"
                      invalid={!!fieldState?.error}
                      id="Address"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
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
          </Form>
        </ModalBody>
      </Modal>
    </>
  );
}

export default Add;
