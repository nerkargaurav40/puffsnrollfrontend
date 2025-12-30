import React, { Fragment, useRef, useState } from "react";
import { Button, ButtonGroup, Table } from "reactstrap";
import { allData } from "./temp";
import { ChevronsLeft, ChevronsRight } from "react-feather";
import { useReactToPrint } from "react-to-print";
import { useNavigate } from "react-router-dom";

const OutletOrderTable = ({ data = allData }) => {
  const [ouletListIndex, setOutletListIndex] = useState(0);

  const organizeData = (data) => {
    const productsTotal = {};
    const outletData = {};

    if (!data.outlet_orders || data.outlet_orders.length === 0) {
      return {
        productsTotal: {},
        outletData: {},
        outlets: [],
        outlets2: { count: 0, matrix: [], bucket: [] },
      };
    }
    data.total_quantities.forEach((item) => {
      productsTotal[item.variantName] = item.total_quantity;
    });

    data.outlet_orders.forEach((outlet) => {
      outlet.orders.forEach((order) => {
        if (!outletData[order.variant]) {
          outletData[order.variant] = {};
        }

        outletData[order.variant][outlet.outlet] = order.quantity;
      });
    });

    return {
      productsTotal,
      outletData,
      outlets: data.outlet_orders.map((o) => o.outlet),
      outlets2: data.outlet_orders.reduce(
        (acc, o) => {
          if (acc.bucket.length === 10) {
            acc.matrix.push(acc.bucket);
            acc.bucket = [];
          }

          acc.bucket.push(o.outlet);
          acc.count++;

          if (acc.count === data.outlet_orders.length) {
            acc.matrix.push(acc.bucket);
          }
          return acc;
        },
        {
          count: 0,
          matrix: [],
          bucket: [],
        }
      ),
    };
  };

  const navigate = useNavigate();

  const componentRef = useRef();
  const { productsTotal, outletData, outlets2 } = organizeData(data);
  const outletsMatrix = outlets2.matrix || [];
  const currentMatrix = outletsMatrix[ouletListIndex] || [];

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const onPrint = () => {
    const dataToString = JSON.stringify({
      productsTotal,
      outletData,
      outlets: outlets2,
    });
    navigate("/product/order/print", {
      state: {
        string: dataToString,
      },
    });
  };

  return (
    <Fragment>
      <div className="d-flex justify-content-between mt-2 mx-1">
        <Button color={"primary"} onClick={onPrint}>
          Print
        </Button>
        <div className="align-self-center">
          Total Outlets {outlets2.count} - list is {ouletListIndex * 10} to{" "}
          {(ouletListIndex ? ouletListIndex : 1) * 10 + 10}
        </div>
        <ButtonGroup className="mb-1">
          <Button
            color="primary"
            disabled={ouletListIndex === 0}
            onClick={() => setOutletListIndex((num) => num - 1)}
            className="btn-sm"
          >
            <ChevronsLeft />
          </Button>
          <Button
            color="primary"
            disabled={ouletListIndex === outlets2.matrix.length - 1}
            onClick={() => setOutletListIndex((num) => num + 1)}
            className="btn-sm"
          >
            <ChevronsRight />
          </Button>
        </ButtonGroup>
      </div>
      <div ref={componentRef}>
        {outletsMatrix.length > 0 ? (
          <Table responsive>
            <thead>
              <tr>
                <th scope="col" className="text-nowrap">
                  Product Name
                </th>
                {outlets2.matrix[ouletListIndex].map((outlet, index) => (
                  <th key={index} scope="col" className="text-nowrap">
                    {outlet}
                  </th>
                ))}
                <th scope="col" className="text-nowrap">
                  Order Total
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(outletData).map((product, index) => (
                <tr key={index}>
                  <td scope="col" className="text-nowrap">
                    {product}
                  </td>
                  {outlets2.matrix[ouletListIndex].map((outlet, idx) => (
                    <td key={idx}>{outletData[product][outlet] || 0}</td>
                  ))}
                  <td>{productsTotal[product]}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <div>No data available</div>
        )}
      </div>
    </Fragment>
  );
};

export default OutletOrderTable;
