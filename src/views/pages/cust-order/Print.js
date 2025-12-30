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
   const status = {
      2: { title: "Cash", color: "light-primary" },
      3: { title: "UPI", color: "light-info" },
      4: { title: "Both", color: "light-success" },
    };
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
        <div>Bill No: {order.ordered_id}</div>
        <div style={{ float: "right" }}>Date: {order.order_date}</div>
      </div>

      <div style={styles.row}>
        <div>User: {order.user.first_name}{order.user.last_name}</div>
        <div style={{ float: "right" }}>Phone: {order.user.mobile}</div>
      </div>

      <hr />
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Item</th>
            <th style={styles.th}>Qty</th>
           {/*  <th style={styles.th}>Rate</th> */}
            <th style={styles.th}>Amt</th>
          </tr>
        </thead>
        <tbody>
            <tr>
                <td style={styles.td}>{order.cake_name} - {order.flavour} - {order.weight}</td>
                <td style={styles.td}>1</td>
                {/* <td>{order.total_amount}</td> */}
                <td style={styles.td}>{order.total_amount}</td>
            </tr>
        </tbody>
        
      </table>
      <hr />
      <div style={styles.totalRow}>
        <span>Total: </span>
        <span>₹ {order.total_amount}</span>
      </div>

      {order.is_discount && (
        <>
          <div style={styles.totalRow}>
            <span>Discount ({order.discount_per} %): </span>
            <span>₹{order.discount_value}</span>
          </div>
        </>
      )}
      <hr />
      <hr />
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Payment Date</th>
            <th style={styles.th}>Payment Mode</th>
            <th style={styles.th}>Cash Amount</th>
            <th style={styles.th}>UPI Amount</th>
          </tr>
        </thead>
        <tbody>
            {order.order_payments.map((item, index) => (
            <tr key={index}>
              <td style={styles.td}>
                 {item.payment_date}
              </td>
              <td style={styles.td}>{status[item.payment_mode]?.title}</td>
              <td style={styles.td}>{item.cash_amt}</td>
              <td style={styles.td}>{item.upi_amt}</td>
            </tr>
          ))}


           
        </tbody>
        
      </table>

      {/* {order.payment_mode === 4 && (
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
      )} */}

      <div style={styles.totalRow}>
        <span>Total Paid:</span>
        <span>₹{order.advanced_payment}</span>
      </div>
      <div style={styles.totalRow}>
        <span>Remaining Amount:</span>
        <span>₹{order.remaining_amount}</span>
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
