import React, { useState, Fragment, useEffect } from "react";
// ** Invoice Add Components

import { X, Plus, Hash } from "react-feather";
import companyLogo from "./nav-logo.png";
import Flatpickr from "react-flatpickr";
import "@styles/react/libs/flatpickr/flatpickr.scss";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import useJwt from "@src/auth/jwt/useJwt";
// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Form,
  Input,
  Label,
  Button,
  CardBody,
  CardText,
  InputGroup,
  InputGroupText,
  Table,
} from "reactstrap";
import { useLocation, Navigate } from "react-router-dom";
// ** Styles
import "@styles/react/libs/flatpickr/flatpickr.scss";
import "@styles/base/pages/app-invoice.scss";

function create() {
  const { orderData: order } = useLocation().state;
  const navigate = useNavigate();
  const [count, setCount] = useState(1);
  const [picker, setPicker] = useState(new Date());
  const [dueDatepicker, setDueDatePicker] = useState(new Date());
  const [invoiceNumber, setInvoiceNumber] = useState(""); //getUserDetails
  const [userDetails, setUserDetails] = useState("");
  let subtotal = 0;
  const [updatedOrder, setUpdatedOrder] = useState({ ...order });

  const handleClick = async () => {
    try {
      /* updatedOrder = {
        ...order,
        invoiceNumber: invoiceNumber,
        totalAmount: subtotal,
      };
      console.log(updatedOrder); */

      const response = await useJwt.createInvoice({
        ...updatedOrder,
        invoiceNumber: invoiceNumber,
        totalAmount: subtotal,
      }); // Replace with actual API method

      if (response.status === 200 || response.status === 201) {
        alert("Invoice created successfully!");
        // Navigate only after API is successful
        navigate("/invoice/print", {
          state: {
            orderData: updatedOrder,
          },
        });
      } else {
        alert("Failed to create invoice.");
      }
    } catch (error) {}
  };

  useEffect(() => {
    (async () => {
      try {
        // First API: Get Invoice Number
        const { data: invoiceData } = await useJwt.getInvoiceNumber();
        setInvoiceNumber(invoiceData.next_invoice_number);

        // Second API: Get User Details (pass user ID as needed)
        const userId = order.outletID; // or wherever you're storing it
        const { data: userData } = await useJwt.getUserDetails(userId);
        setUserDetails(userData); // Assume you have a state for user details
        setUpdatedOrder((prev) => ({
          ...prev,
          userData: userData,
          invoiceNumber: invoiceData.next_invoice_number,
        }));
      } catch (e) {
        console.error("Error in fetching data:", e);
      }
    })();
  }, []);

  return (
    <div className="invoice-add-wrapper">
      <Row className="invoice-add">
        <Col xl={12} md={12} sm={12}>
          {/* <AddCard /> */}
          <Card className="invoice-preview-card">
            {/* Header */}
            <CardBody className="invoice-padding pb-0">
              <div className="d-flex justify-content-between flex-md-row flex-column invoice-spacing mt-0">
                <div>
                  <div className="logo-wrapper">
                    <img src={companyLogo} alt="Company Logo" />
                    <h3 className="text-primary invoice-logo"></h3>
                  </div>
                  <p className="card-text mb-25">
                    Puffs n Rolls, Soraa Building, 65/1, Satpur MIDC,
                  </p>
                  <p className="card-text mb-25">
                    Opposite Bosch Company, Near Mahindra Bhavin Wheels,
                  </p>
                  <p className="card-text mb-0">
                    Nashik, Maharashtra-422007 India
                  </p>
                </div>
                <div className="invoice-number-date mt-md-0 mt-2">
                  <div className="d-flex align-items-center justify-content-md-end mb-1">
                    <h6 className="invoice-title">Invoice</h6>
                    <InputGroup className="input-group-merge invoice-edit-input-group disabled">
                      <InputGroupText>
                        <Hash size={15} />
                      </InputGroupText>
                      <Input
                        type="number"
                        className="invoice-edit-input"
                        value={invoiceNumber}
                        placeholder="53634"
                        disabled
                      />
                    </InputGroup>
                  </div>

                  <div className="d-flex align-items-center mb-1">
                    <span className="title">Order ID:</span>
                    <InputGroup className="input-group-merge invoice-edit-input-group disabled">
                      <InputGroupText>
                        <Hash size={15} />
                      </InputGroupText>
                      <Input
                        type="number"
                        className="invoice-edit-input"
                        value={order.orderID}
                        placeholder="53634"
                        disabled
                      />
                    </InputGroup>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <span className="title">Date:</span>
                    <Flatpickr
                      value={picker}
                      onChange={(date) => setPicker(date)}
                      className="form-control invoice-edit-input date-picker"
                    />
                  </div>
                </div>
              </div>
            </CardBody>
            {/* /Header */}

            <hr className="invoice-spacing" />

            {/* Address and Contact */}
            <CardBody className="invoice-padding pt-0">
              <Row className="row-bill-to invoice-spacing">
                <Col className="col-bill-to ps-0" xl="8">
                  <h6 className="invoice-to-title">Invoice To:</h6>
                  <div className="invoice-customer">
                    <Fragment>
                      <div className="customer-details mt-1">
                        <p className="mb-25">{userDetails.outletName}</p>
                        <p className="mb-25">GSTIN:{userDetails.gstno}</p>
                        <p className="mb-25">FSSAI No: {userDetails.fssaino}</p>
                        <p className="mb-25">{userDetails.Address}</p>
                        <p className="mb-0">{userDetails.mobile}</p>
                        <p className="mb-0">{userDetails.email}</p>
                      </div>
                    </Fragment>
                  </div>
                </Col>
              </Row>
            </CardBody>
            {/* /Address and Contact */}

            {/* Product Details */}
            <CardBody className="invoice-padding invoice-product-details">
              <Table responsive bordered className="mb-0">
                <thead>
                  <tr>
                    <th style={{ width: "5%" }}>#</th>
                    <th style={{ width: "40%" }}>Item</th>
                    <th style={{ width: "20%" }}>Rate</th>
                    <th style={{ width: "10%" }}>Qty</th>
                    <th style={{ width: "10%" }}>Supply Qty</th>
                    <th style={{ width: "15%" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orders.map((item, index) => {
                    //const total = item.rate * item.qtyUpdate;
                    const total =
                      item.rate *
                      (item.qtyUpdate ? item.qtyUpdate : item.quantity);
                    subtotal += total; // accumulate subtotal
                    return (
                      <tr key={item.variantID}>
                        <td>{index + 1}</td>
                        <td>{item.variantID ? item.variant : item.product}</td>
                        <td>₹ {item.rate}</td>
                        <td>{item.quantity}</td>
                        <td>
                          {item.qtyUpdate ? item.qtyUpdate : item.quantity}
                        </td>
                        <td>₹ {total}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </CardBody>

            {/* /Product Details */}

            {/* Invoice Total */}
            <CardBody className="invoice-padding">
              <Row className="invoice-sales-total-wrapper">
                <Col
                  className="mt-md-0 mt-3"
                  md={{ size: "6", order: 1 }}
                  xs={{ size: 12, order: 2 }}
                ></Col>
                <Col
                  className="d-flex justify-content-end"
                  md={{ size: "6", order: 2 }}
                  xs={{ size: 12, order: 1 }}
                >
                  <div className="invoice-total-wrapper">
                    <div className="invoice-total-item">
                      <p className="invoice-total-title">Subtotal:</p>
                      <p className="invoice-total-amount">₹ {subtotal}</p>
                    </div>

                    <hr className="my-50" />
                    <div className="invoice-total-item">
                      <p className="invoice-total-title">Total:</p>
                      <p className="invoice-total-amount">₹ {subtotal}</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </CardBody>
            {/* /Invoice Total */}

            <hr className="invoice-spacing mt-0" />

            {/* Invoice Note */}

            {/* /Invoice Note */}
            <Card className="invoice-action-wrapper">
              <CardBody>
                <Row>
                  <Col class="xl-12">
                    <Button color="primary" onClick={handleClick} block>
                      Save
                    </Button>
                  </Col>
                </Row>
              </CardBody>
            </Card>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default create;
