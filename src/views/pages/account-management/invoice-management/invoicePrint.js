import React, { useState, Fragment, useRef, useEffect } from "react";
import "./Invoice.css"; // Contains print styles
import companyLogo from "./nav-logo.png";
import { useLocation } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
const invoicePrint = () => {
  let subtotal = 0;
  const location = useLocation();
  const { orderData } = location.state || {};
  const componentRef = useRef(null);
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `Invoice-${orderData?.invoiceNumber || "Print"}`,
  });
  console.log(orderData);

  useEffect(() => {
    if (orderData) {
      // Delay the print until the DOM is fully rendered
      const timer = setTimeout(() => {
        handlePrint();
      }, 500); // delay slightly to ensure full render
      return () => clearTimeout(timer);
    }
  }, [orderData]);

  if (!orderData) return <p>Loading invoice data...</p>;

  return (
    <div className="invoice-wrapper" ref={componentRef}>
      <div className="header">
        <div className="logo-section">
          <img src={companyLogo} alt="Logo" className="logo" />
          <p>
            Puffs n Rolls, Soraa Building, 65/1, Satpur MIDC, <br />
            Opposite Bosch Company, Near Mahindra Bhavin Wheels, <br />
            Nashik, Maharashtra-422007 India
          </p>
        </div>
        <div className="order-info">
          <p>
            Invoice : <strong>#{orderData.invoiceNumber}</strong>
          </p>
          <p>
            Order ID: <strong>#{orderData.orderID}</strong>
          </p>
          <p>
            Date: <strong>#{orderData.orderID}</strong>
          </p>
        </div>
      </div>

      <div className="invoice-to">
        <h4>Invoice To:</h4>
        <p>
          {orderData.userData.outletName} <br />
          GSTIN:{orderData.userData.gstno} <br />
          FSSAI No: {orderData.userData.fssaino} <br />
          {orderData.userData.Address}
          <br />
          {orderData.userData.mobile} <br />
          {orderData.userData.email}
        </p>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "20px",
          tableLayout: "fixed",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "left",
              }}
            >
              #
            </th>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "left",
              }}
            >
              ITEM
            </th>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "right",
              }}
            >
              RATE
            </th>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "right",
              }}
            >
              QTY
            </th>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "right",
              }}
            >
              SUPPLY QTY
            </th>
            <th
              style={{
                border: "1px solid black",
                padding: "5px",
                textAlign: "right",
              }}
            >
              TOTAL
            </th>
          </tr>
        </thead>
        <tbody>
          {orderData.orders.map((item, index) => {
            const total =
              item.rate * (item.qtyUpdate ? item.qtyUpdate : item.quantity);
            subtotal += total;
            return (
              <tr key={item.variantID}>
                <td style={{ border: "1px solid black", padding: "5px" }}>
                  {index + 1}
                </td>
                <td style={{ border: "1px solid black", padding: "5px" }}>
                  {item.variantID ? item.variant : item.product}
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "5px",
                    textAlign: "right",
                  }}
                >
                  ₹ {item.rate}
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "5px",
                    textAlign: "right",
                  }}
                >
                  {item.quantity}
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "5px",
                    textAlign: "right",
                  }}
                >
                  {item.qtyUpdate ? item.qtyUpdate : item.quantity}
                </td>
                <td
                  style={{
                    border: "1px solid black",
                    padding: "5px",
                    textAlign: "right",
                  }}
                >
                  ₹ {total}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div
        style={{
          textAlign: "right",
          fontWeight: "bold",
          paddingRight: "10px",
        }}
      >
        <p>Subtotal: ₹ {subtotal}</p>
        <p>Total: ₹ {subtotal}</p>
      </div>
    </div>
  );
};

export default invoicePrint;
