// ** Custom Components
import Avatar from "@components/avatar";

// ** Reactstrap Imports
import { Table, Card, Button } from "reactstrap";

// ** Icons Imports
import {
  Monitor,
  Coffee,
  Watch,
  TrendingUp,
  TrendingDown,
  Plus,
  Minus,
  Trash,
} from "react-feather";

// ** Icons Imports

import InputNumber from "rc-input-number";
import { Controller } from "react-hook-form";
import { Fragment } from "react";

const SelectedProductList = (props) => {
  const { selectedProduct, control, remove, setValue } = props;

  if (!selectedProduct || !selectedProduct.length) return null;

  // ** vars
  const colorsArr = {
    Technology: "light-primary",
    Grocery: "light-success",
    Fashion: "light-warning",
  };

  const handleTotal = (number, index, price) => {
    setValue(`product_details.${index}.totalPrice`, number * price);
  };

  const renderData = () => {
    return selectedProduct.map((col, index) => {
      return (
        <tr key={col.id}>
          <td>
            <div className="d-flex align-items-center">{col.name}</div>
          </td>
          <td>
            <div className="d-flex align-items-center">{col.price}</div>
          </td>
          <td className="d-flex align-items-center">
            <Controller
              control={control}
              name={`product_details.${index}.productQty`}
              render={({ field }) => (
                <Fragment>
                  <InputNumber
                    {...field}
                    upHandler={<Plus />}
                    downHandler={<Minus />}
                    id={`primary-number-input`}
                    className={`input-primary`}
                    formatter={(value) => value.replace(/[^\d]/g, '')} // Allow only numbers
                    parser={(value) => value.replace(/[^\d]/g, '')}
                    onChange={(number) => {
                      if (!isNaN(number)) {
                        field.onChange(number);
                        handleTotal(number, index, col.price);
                      }
                    }}
                  />
                </Fragment>
              )}
            />
          </td>
          <td>
            <div>
             
                <Trash size={11} />
            </div>
          </td>
        </tr>
      );
    });
  };

  return (
    <Card className="card-company-table">
      <Table responsive>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Product Price</th>
            <th>QTY</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>{renderData()}</tbody>
      </Table>
    </Card>
  );
};

export default SelectedProductList;
