import React, { useState, Fragment, useRef, useEffect } from "react";
import companyLogo from "../account-management/invoice-management/nav-logo.png";

import useJwt from "@src/auth/jwt/useJwt";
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
import { Hash } from "react-feather";
import Flatpickr from "react-flatpickr";
import { useLocation, useNavigate } from "react-router-dom";
import "@styles/base/pages/app-invoice.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";
function view() {
  let subtotal = 0;
  const location = useLocation();
  const { orderData } = location.state || {};
  const navigate = useNavigate();
  let userObj = "";
  const storedUser = localStorage.getItem("userData");
  if (storedUser) {
    userObj = JSON.parse(storedUser); // convert from JSON string to JS object
  }
  const [selectedItems, setSelectedItems] = useState([]);
  const [picker, setPicker] = useState(new Date());
  const [userDetails, setUserDetails] = useState("");
  const [order, setOrder] = useState([]); //getUserDetails
  const handleClick = async () => {
    console.log(selectedItems);
    {{debugger}}
    const response = await useJwt.update_Stock(selectedItems);
    console.log(response);
    if (response.status === 200 || response.status === 201) {
      alert("Stock added successfully!");
      // Navigate only after API is successful
      navigate("/stock");
    } else {
      alert("Failed to add stock.");
    }
  };
  useEffect(() => {
    (async () => {
      try {
        const { data: order } = await useJwt.getOutletOrderData(
          orderData.order
        );
        

        setOrder(order);
        const userId = userObj.user.id;

        const { data: userData } = await useJwt.getUserDetails(userId);
        setUserDetails(userData); // Assume you have a state for user details
      } catch (e) {
        console.error("Error in fetching data:", e);
      }
    })();
  }, [orderData]);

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
                        value={orderData.invoiceNo}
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
                        value={orderData.orderID}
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
                    <th style={{ width: "40%" }}>Item (Batch No)</th>
                    <th style={{ width: "20%" }}>Rate</th>
                    <th style={{ width: "10%" }}>Qty</th>
                    <th style={{ width: "10%" }}>Supply Qty</th>
                    <th style={{ width: "15%" }}>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order[0] &&
                    order[0].map((item, index) => {
                      const total =
                        item.variationAmount *
                        (item.qtyUpdate ? item.qtyUpdate : item.qty);
                      subtotal += total; // accumulate subtotal
                      const isChecked = selectedItems.some(
                        (i) => i.variant === item.variationID
                      );
                      const handleCheckboxChange = (e) => {
                        if (e.target.checked) {
                          setSelectedItems([
                            ...selectedItems,
                            {
                              product: item.productID,
                              stock: item.qtyUpdate ? item.qtyUpdate : item.qty,
                              variant: item.variationID,
                              batchNo: item.batchNo,
                            },
                          ]);
                        } else {
                          setSelectedItems(
                            selectedItems.filter(
                              (i) => i.variant !== item.variationID
                            )
                          );
                        }
                      };
                      return (
                        <tr key={item.variationID}>
                          <td>
                            <Input
                              type="checkbox"
                              checked={isChecked}
                              onChange={handleCheckboxChange}
                            />
                          </td>
                          <td>
                            {item.variationID
                              ? item.variationName
                              : item.productName} ({item.batchNo})
                          </td>
                          <td>₹ {item.variationAmount}</td>
                          <td>{item.qty}</td>
                          <td>{item.qtyUpdate ? item.qtyUpdate : item.qty}</td>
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
            {selectedItems.length > 0 && (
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
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default view;
