import React, { useEffect, useState } from "react";

// ** React Imports
import { Fragment, useContext } from "react";

// ** Reactstrap Imports
import { Row, Col } from "reactstrap";

// ** Utils
import { kFormatter } from "@utils";

import useJwt from "@src/auth/jwt/useJwt";

// ** Context
import { ThemeColors } from "@src/utility/context/ThemeColors";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";

// ** Icons Imports
import { Truck, ShoppingBag, CheckSquare, Plus } from "react-feather";

const OrdersCard = () => {
  const [summary, setSummary] = useState({
    total_orders: 0,
    total_cash_payment: 0,
    total_upi_payment: 0,
  });
  const cardList = [
    {
      icon: <ShoppingBag size={21} />,
      color: "primary",
      stats: kFormatter(summary.total_orders),
      statTitle: "Todays Total Order",
    },
    {
      icon: <CheckSquare size={21} />,
      color: "success",
      stats: kFormatter(summary.total_upi_payment),
      statTitle: "Todays UPI Payment",
    },
    {
      icon: <Truck size={21} />,
      color: "danger",
      stats: kFormatter(summary.total_cash_payment),
      statTitle: "Todays Cash Payment",
    },
    
  ];
  useEffect(() => {
      (async () => {
        try {
          const res  = await useJwt.getOrderSummary([]);
          setSummary(res.data);
          
        } catch (e) {
          console.log(e);
        }
      })();
    }, []);
  return (
    <Row>
      {cardList?.length &&
        cardList?.map((item, index) => (
          <Col key={index} lg="4" sm="6">
            <StatsHorizontal
              icon={item.icon}
              color={item.color}
              stats={item.stats}
              statTitle={item.statTitle}
            />
          </Col>
        ))}
    </Row>
  );
};

export default OrdersCard;
