import React, { useEffect, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { useLocation, Navigate } from "react-router-dom";

const Print = () => {
  const contentRef = useRef();
  const { orderData: order } = useLocation().state;
  console.log(order.orderDetails);
  
  
  const userInfo = (() => {
    try {
      return JSON.parse(localStorage.getItem("userData"));
    } catch (e) {
      return false;
    }
  })();

  const handlePrint = useReactToPrint({
    content: () => contentRef.current,
  });

  useEffect(() => {
    if (contentRef.current) {
      handlePrint();
    }
  }, []);

  if (!order || !userInfo) return <Navigate to={-1} />;

  return (
    <div ref={contentRef} style={styles.printContainer}>
      <style>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
            width: 80mm;
          }
        }
      `}</style>

      <div style={styles.centerText}>
        <div style={styles.bold}>{userInfo.user.outletName}</div>
        <div>{userInfo.user.Address}</div>
        <div>FSSAI No: {userInfo.user.fssaino}</div>
        <div>GSTIN: {userInfo.user.gstno}</div>
        <div>Email: {userInfo.user.email}</div>
        <div>State: Maharashtra</div>
        <hr />
        <div style={styles.bold}>Cash Memo</div>
      </div>

      <div style={styles.row}>
        <div>Bill No: {order.orderID}</div>
        <div style={{ float: "right" }}>Date: {order.orderDate}</div>
      </div>

      <div style={styles.row}>
        <div>User: {order.userDetails.name}</div>
        <div style={{ float: "right" }}>Phone: {order.userDetails.phone}</div>
      </div>

      <hr />
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Item</th>
            <th style={styles.th}>Qty</th>
            <th style={styles.th}>Rate</th>
            <th style={styles.th}>Amt</th>
          </tr>
        </thead>
        <tbody>
          {order.orderDetails.map((item, index) => (
            <tr key={index}>
              <td style={styles.td}>
                {item.variationID ? item.variationName : item.productName}
                {item.is_complementary && <span style={{ color: 'green' }}> (Complementary)</span>}
                {item.isdiscount && <span style={{color: 'red'}}> {item.discount_val} {item.discount_type==1?"%":"₹"}</span>}
              </td>

              <td style={styles.td}>{item.qty}</td>
              <td style={styles.td}>{item.variationAmount}</td>
              <td style={styles.td}>
                {item.isdiscount ? (
                  <>
                    <s>{item.variationAmount * item.qty}</s>
                    <br />
                    {item.final_amt}
                  </>
                ) : (
                  item.is_complementary ? 0 : item.variationAmount * item.qty
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
      <div style={styles.totalRow}>
        <span>Total: </span>
        <span>₹ {order.total_discount > 0
      ? order.paidAmt + order.total_discount
      : order.paidAmt}</span>
      </div>

      {order.total_discount > 0 && (
        <>
          <div style={styles.totalRow}>
            <span>Discount: </span>
            <span>₹{order.total_discount}</span>
          </div>
        </>
      )}

      {order.payment_mode === 4 && (
        <>
          <div style={styles.totalRow}>
            <span>Cash: ₹{order.cash_amt}</span>
            <span>UPI: ₹{order.upi_amt}</span>
          </div>
        </>
      )}

       {order.payment_mode === 2 && (
        <>
          <div style={styles.totalRow}>
            <span>Cash: </span>
            <span>₹{order.cash_amt}</span>
          </div>
        </>
      )}

      {order.payment_mode === 3 && (
        <>
          <div style={styles.totalRow}>
           
            <span>UPI: ₹{order.upi_amt}</span>
          </div>
        </>
      )}

      <div style={styles.totalRow}>
        <span>Total Paid:</span>
        <span>₹{order.paidAmt}</span>
      </div>

      <hr />
      <div style={styles.centerText}>
        <div style={styles.small}>
          We declare that this invoice shows the actual price of the goods and
          all particulars are true.
        </div>
        <div style={styles.small}>
          We are registered under GST Composition Scheme.
        </div>
        <div style={{ marginTop: "8px" }}>Thank you! Visit Again!</div>
      </div>
    </div>
  );
};

const styles = {
  printContainer: {
    width: "80mm",
    fontFamily: "monospace",
    fontSize: "14px",
    padding: "5px",
    color: "#000",
  },
  centerText: {
    textAlign: "center",
    marginBottom: "8px",
  },
  bold: {
    fontWeight: "bold",
  },
  small: {
    fontSize: "11px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    marginBottom: "4px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    borderBottom: "1px solid black",
    padding: "2px",
    textAlign: "left",
  },
  td: {
    padding: "2px",
    textAlign: "left",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "bold",
    fontSize: "14px",
    marginTop: "4px",
  },
};

export default Print;
