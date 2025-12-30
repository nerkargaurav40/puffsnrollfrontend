import React, { Fragment, useEffect, useRef, useState } from "react";
import { Button, ButtonGroup, Table } from "reactstrap";
import { ChevronsLeft, ChevronsRight } from "react-feather";
import { useReactToPrint } from "react-to-print";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";

const PrintTable = styled.div`
  @media print {
    table {
      width: 100%;
      overflow: hidden;
      margin: "10px";
    }
    thead,
    tbody,
    tr,
    td,
    th {
      page-break-inside: avoid !important;
    }
    tr {
      display: table-row;
      page-break-inside: avoid;
      page-break-after: auto;
    }
    table,
    th,
    td {
      border: 1px solid black;
    }
    th,
    td {
      word-wrap: break-word;
      white-space: normal;
    }
    .text-center {
      text-align: center;
    }
  }
`;

const OutletOrderTable = () => {
  const [ouletListIndex, setOutletListIndex] = useState(0);
  const [isDataLoad, setIsDataLoad] = useState(false);
  const [productsTotal, setProductTotal] = useState([]);
  const [outletData, setOutletData] = useState([]);
  const [outlets, setOulets] = useState([]);
  const tableRef = useRef();

  const navigate = useNavigate();
  const location = useLocation();

  const handlePrint = useReactToPrint({
    content: () => tableRef.current,
  });

  useEffect(() => {
    if (location.state) {
      const { string } = location.state;
      const { productsTotal, outletData, outlets } = JSON.parse(string);
      setProductTotal(productsTotal);
      setOutletData(outletData);
      setOulets(outlets);
      setIsDataLoad(true);
    } else {
      navigate(-1);
    }
  }, []);

  useEffect(() => {
    if (isDataLoad) {
      handlePrint();
    }
  }, [isDataLoad]);

  if (!isDataLoad) return <p>Loading...</p>;

  return (
    <Fragment>
      <PrintTable ref={tableRef}>
        {outlets.matrix.map((data, index) => {
          return (
            <Fragment>
              <div>Page : {index + 1}</div>
              <Table responsive key={index}>
                <thead>
                  <tr>
                    <th scope="col" className="text-nowrap">
                      Product Name
                    </th>
                    {data.map((outlet, index) => (
                      <th key={index} scope="col" className="text-wrap">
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
                      <td
                        scope="col"
                        className="text-wrap"
                        style={{ maxWidth: "200px" }}
                      >
                        {product}
                      </td>
                      {data.map((outlet, idx) => (
                        <td key={idx} className="text-center">
                          {outletData[product][outlet] || 0}
                        </td>
                      ))}
                      <td className="text-center">{productsTotal[product]}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Fragment>
          );
        })}
      </PrintTable>
    </Fragment>
  );
};

export default OutletOrderTable;
