import React, { useState, useContext, Fragment } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Label,
  Col,
  Form,
} from "reactstrap";
import { Controller, useForm } from "react-hook-form";
//import QRCode from 'react-qr-code';
import useJwt from "@src/auth/jwt/useJwt";
import { POSContext } from "./index";
import { Navigate, useNavigate } from "react-router-dom";

const PaymentButton = () => {
  const { customerItems,grandTotal, selectedCartItem,cakeDiscountTotal,subTotal, invoiceDate, order } = useContext(POSContext);
  
  
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
    setValue,
  } = useForm({
    defaultValues: {
    
    paymentMethod: order?.payment_mode ?? "",
    
  }
  });
  const [modal, setModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(order?.payment_mode ?? "");
  const [isCardDetailsVisible, setIsCardDetailsVisible] = useState(true);
  const [isNewCard, setIsNewCard] = useState(true);
  const [amount, setAmount] = useState("");

  const toggleModal = async () => {
    console.log(customerItems);
    
    //setModal(!modal)
    try {
         const updatedPayload = {
            ...customerItems,
            cart: selectedCartItem[0].cart, // Add your key-value
        };
        console.log(updatedPayload);
        
      const response = await useJwt.updateCart(updatedPayload);
      console.log("Updated item:", response.data);

      // Refresh cart items
      
      setModal(!modal);
    } catch (e) {
      console.error("Update failed", e);
    }
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleAmountChange = (event) => {
    setAmount(event.target.value);
  };

  const handleAddNewCard = () => {
    setIsCardDetailsVisible(true);
    setIsNewCard(true);
  };

  const onSubmit = async (data2) => {
    console.log(data2);
    console.log(subTotal);
    console.log(cakeDiscountTotal);
    
    
    try {
      data2.cart_id = selectedCartItem[0].cart;
      data2.order_from = 2;
      data2.total_discount = cakeDiscountTotal;
      data2.sub_total = subTotal;
      data2.invoiceDate = invoiceDate;
      const { data } = await useJwt.addoutletCustomerPayment(data2);
      console.log(data);

      const row = await useJwt.getOrderByID(data.cardData.id);
      console.log(row.data[0]);

      navigate("/pos/print", { state: { orderData: row.data[0] } });
    } catch (err) {
      console.log(err);

      alert(JSON.stringify(err.response));
    }
  };

  return (
    <div className="d-flex justify-content-end">
      <Button className="my-1" color="primary" onClick={toggleModal}>
       Save & Payment
      </Button>

      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Make Payment</ModalHeader>
        <ModalBody className="modal-lg">
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="d-flex flex-column">
              <div className="d-flex flex-column mb-1">
                <Label for="amount">Amount</Label>
                <Controller
                  control={control}
                  name="amount"
                  defaultValue={grandTotal}
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="amount"
                        readOnly
                      />
                      {errors && (
                        <small className="text-danger">{errors.message}</small>
                      )}
                    </Fragment>
                  )}
                />
              </div>

              <div className="d-flex flex-column mb-1">
                <Label for="paymentMethod">Payment Method</Label>
                <Controller
                  control={control}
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
                      {errors && (
                        <small className="text-danger">{errors.message}</small>
                      )}
                    </Fragment>
                  )}
                />
              </div>

              {paymentMethod === "1" && (
                <div>
                  <h5>Credit Card Information</h5>

                  {/* <div className="d-flex flex-column mb-1">
                    <Label for="cardNumber">Card Number</Label>
                    {isNewCard ? (
                      <Input
                        type="text"
                        id="cardNumber"
                        placeholder="Enter Card Number..."
                      />
                    ) : (
                      <Input type="select" id="cardNumber">
                        <option>--- Select Card No ---</option>
                        <option>1234 5678 9876 5432</option>
                        <option>1111 2222 3333 4444</option>
                      </Input>
                    )}
                  </div> */}
                  <div className="d-flex flex-column mb-1">
                    <Label for="cardNumber">Card Number</Label>
                    <Controller
                      control={control}
                      name="cardNumber"
                      rules={{ required: true }}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            {...field}
                            type="text"
                            invalid={!!fieldState?.error}
                            id="cardNumber"
                            maxlength="16"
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
                  <div className="d-flex flex-column mb-1">
                    <Label for="cvvNumber">CVV Number</Label>
                    <Controller
                      control={control}
                      name="cvvNumber"
                      rules={{ required: true }}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            {...field}
                            type="text"
                            invalid={!!fieldState?.error}
                            id="cvvNumber"
                            maxlength="3"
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

                  {/* <div className="d-flex flex-column mb-1">
                    <Label for="cvvNumber">CVV Number</Label>
                    <Input
                      type="text"
                      id="cvvNumber"
                      placeholder="CVV Number..."
                    />
                  </div> */}

                  {!isCardDetailsVisible && (
                    <Button
                      color="secondary"
                      className="mb-1"
                      onClick={handleAddNewCard}
                    >
                      Add New Card
                    </Button>
                  )}

                  {isCardDetailsVisible && (
                    <div>
                      <h5>Card Expiry</h5>
                      <div className="d-flex mb-1 gap-2">
                        <div className="flex-column mr-2 w-50">
                          <Label for="expiryMonth">Month</Label>
                          <Controller
                            control={control}
                            name="expiryMonth"
                            rules={{ required: true }}
                            render={({ field, fieldState }) => (
                              <Fragment>
                                <Input
                                  {...field}
                                  type="select"
                                  invalid={!!fieldState?.error}
                                  id="expiryMonth"
                                >
                                  <option>--Select Month--</option>
                                  <option value="01">Jan</option>
                                  <option value="02">Feb</option>
                                  <option value="03">Mar</option>
                                  <option value="04">Apr</option>
                                  <option value="05">May</option>
                                  <option value="06">Jun</option>
                                  <option value="07">Jul</option>
                                  <option value="08">Aug</option>
                                  <option value="09">Sep</option>
                                  <option value="10">Oct</option>
                                  <option value="11">Nov</option>
                                  <option value="12">Dec</option>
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
                        <div className="flex-column w-50">
                          <Label for="expiryYear">Year</Label>
                          <Controller
                            control={control}
                            name="expiryYear"
                            rules={{ required: true }}
                            render={({ field, fieldState }) => (
                              <Fragment>
                                <Input
                                  {...field}
                                  type="select"
                                  invalid={!!fieldState?.error}
                                  id="expiryYear"
                                >
                                  <option>--Select Year--</option>
                                  <option value="2025">2025</option>
                                  <option value="2026">2026</option>
                                  <option value="2027">2027</option>
                                  <option value="2028">2028</option>
                                  <option value="2029">2029</option>
                                  <option value="2030">2030</option>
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
                      </div>

                      {/* <div className="d-flex flex-column mb-1">
                        <Label for="cardType">Card Type</Label>
                        <Input type="select" id="cardType">
                          <option>Card Type...</option>
                          <option>Visa</option>
                          <option>Mastercard</option>
                          <option>American Express</option>
                        </Input>
                      </div> */}

                      <div className="d-flex flex-column mb-1">
                        <Label for="nameOnCard">Name On Card</Label>
                        <Controller
                          control={control}
                          name="nameOnCard"
                          rules={{ required: true }}
                          render={({ field, fieldState }) => (
                            <Fragment>
                              <Input
                                {...field}
                                type="text"
                                invalid={!!fieldState?.error}
                                id="nameOnCard"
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
                    </div>
                  )}

                  {/* <h5>Address Information</h5>

                  <div className="d-flex flex-column mb-1">
                    <Label for="address">Address</Label>
                    <Input type="text" id="address" value="Charlotte" />
                  </div>

                  <div className="d-flex flex-column mb-1">
                    <Label for="city">City</Label>
                    <Input type="text" id="city" value="Charlotte" />
                  </div>

                  <div className="d-flex flex-column mb-1">
                    <Label for="state">State</Label>
                    <Input type="text" id="state" value="NC" />
                  </div>

                  <div className="d-flex flex-column mb-1">
                    <Label for="country">Country</Label>
                    <Input type="text" id="country" value="US" />
                  </div>

                  <div className="d-flex flex-column mb-1">
                    <Label for="pinCode">Pin Code</Label>
                    <Input type="text" id="pinCode" value="238742" />
                  </div> */}
                </div>
              )}
              {paymentMethod === "4" && (
                <div>
                  <h5>Payment Information</h5>
                  <div className="d-flex flex-column">
                    <div className="d-flex flex-column mb-1">
                      <Label for="cash_amt">Cash Amount</Label>
                      <Controller
                        control={control}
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
                            {errors && (
                              <small className="text-danger">
                                {errors.message}
                              </small>
                            )}
                          </Fragment>
                        )}
                      />
                    </div>
                    <div className="d-flex flex-column mb-1">
                      <Label for="upi_amt">UPI Amount</Label>
                      <Controller
                        control={control}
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
                            {errors && (
                              <small className="text-danger">
                                {errors.message}
                              </small>
                            )}
                          </Fragment>
                        )}
                      />
                    </div>
                  </div>
                </div>
              )}
              {/* {paymentMethod === "UPI" && (
                <div>
                  <h5>Scan UPI QR Code</h5>

                  <QRCode
                    value={`upi://pay?pa=irfan@upi&pn=John%20Doe&mc=123456&tid=1234567890&tr=123456&tn=Payment%20for%20service&am=${amount}&cu=INR`}
                  />
                </div>
              )} */}
              {order && Object.keys(order).length > 0 && (
                <div className="d-flex flex-column mb-1">
                  <Label for="refundAmount">Refund Amount</Label>
                  <Controller
                    control={control}
                    name="refundAmount"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="refundAmount"
                          placeholder="Enter refund amount"
                        />
                        {fieldState?.error && (
                          <small className="text-danger">{fieldState?.error.message}</small>
                        )}
                      </Fragment>
                    )}
                  />
                </div>
              )}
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
        {/* <ModalFooter>
          <Button color="primary" onClick={toggleModal}>
            Submit
          </Button>
        </ModalFooter> */}
      </Modal>
    </div>
  );
};

export default PaymentButton;
