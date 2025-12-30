// ** Third Party Components
import classnames from "classnames";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Reactstrap Imports
import {
  Card,
  CardTitle,
  CardBody,
  CardText,
  Badge,
  Button,
  Input,
  Label,
  Table,
} from "reactstrap";

import { getUserData } from "@utils";
import { Trash } from "react-feather";
import { useState } from "react";

const CardAppDesign = (props) => {
  const { selectedProduct, action } = props;
  console.log(selectedProduct);

  //** State */
  const [loader, setLoader] = useState(false);

  const user = getUserData();

  const currentDate = new Date()
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .replace(/ /g, ", ");

  const handleClick = async () => {
    /*  const data = {
      order_details: selectedProduct.map(
        ({ productName, productQty, productMRP, id }) => ({
          productName,
          productAmt: productMRP,
          productQty: productQty,
          product: id,
        })
      ),
    }; */

    const data = {
      order_details: selectedProduct.map(
        ({
          productName,
          productQty,
          productMRP,
          id,
          productVarientsQty,
          weight,
          unit,
          product_name,
          price,
          product,
        }) => {
          if (productVarientsQty && productVarientsQty > 0) {
            return {
              productName: `${product_name} - ${weight} - ${unit}`,
              productAmt: price,
              productQty: productVarientsQty,
              product: product,
              productVarients: id,
            };
          } else {
            return {
              productName,
              productAmt: productMRP,
              productQty: productQty,
              product: id,
            };
          }
        }
      ),
    };

    setLoader(true);
    await action(data);
    setLoader(false);
  };

  const renderData = () => {
    return selectedProduct.map((col) => {
      if (col.productVarientsQty && col.productVarientsQty > 0) {
        return (
          <tr key={col.name}>
            <td style={{ fontSize: "13px" }}>
              {col.product_name} - {col.weight} - {col.unit}
            </td>
            <td style={{ fontSize: "13px" }}>{col.productVarientsQty}</td>
          </tr>
        );
      } else {
        return (
          <tr key={col.name}>
            <td style={{ fontSize: "13px" }}>{col.productName}</td>
            <td style={{ fontSize: "13px" }}>{col.productQty}</td>
          </tr>
        );
      }
    });
  };
  return (
    <Card className="card-app-design card-company-table mb-0">
      <CardBody>
        <div className="d-flex justify-content-end">
          <Badge color="light-primary">{currentDate}</Badge>
        </div>
        <CardTitle className="mt-1 mb-75">Order</CardTitle>

        <Table responsive>
          <thead>
            <tr>
              <th className="" style={{ fontSize: "10px" }}>
                product Name
              </th>
              <th className="" style={{ fontSize: "10px" }}>
                productQty
              </th>
            </tr>
          </thead>
          <tbody>{renderData()}</tbody>
        </Table>
        <div className="d-flex justify-content-end my-1">
          <Button color="primary" onClick={handleClick}>
            {loader ? "Submiting..." : "Order Submit"}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default CardAppDesign;
