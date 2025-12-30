import React from "react";

// ** React Imports
import { Fragment, useContext } from "react";

// ** Reactstrap Imports
import { Row, Col } from "reactstrap";

// ** Utils
import { kFormatter } from "@utils";

// ** Context
import { ThemeColors } from "@src/utility/context/ThemeColors";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";

// ** Icons Imports
import { Truck, ShoppingBag, CheckSquare, Plus } from "react-feather";

const OrderStatusCard = () => {
  const cardList = [
    {
      icon: <CheckSquare size={21} />,
      color: "success",
      stats: kFormatter(1300),
      statTitle: "Order Received",
    },
    {
      icon: <Truck size={21} />,
      color: "danger",
      stats: kFormatter(200),
      statTitle: "Order Pending",
    },
    {
      icon: <ShoppingBag size={21} />,
      color: "primary",
      stats: kFormatter(1000),
      statTitle: "Total Order",
    },
  ];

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

export default OrderStatusCard;
