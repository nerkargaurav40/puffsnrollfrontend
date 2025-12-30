import React, { useState, useEffect } from "react";
//import { ExpandableTable, data, columns } from "../fakedb/data";

import ExpandableTable from "./ExpanTable";
import useJwt from "@src/auth/jwt/useJwt";
// ** Third Party Components
import ReactPaginate from "react-paginate";
import { ChevronDown, Search } from "react-feather";
import DataTable from "react-data-table-component";

// ** Third Party Components
import Flatpickr from "react-flatpickr";
import Select from "react-select";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";

// ** Reactstrap Imports
import {
  Card,
  CardHeader,
  CardTitle,
  Input,
  InputGroup,
  InputGroupText,
  Row,
  Badge,
  Button,
} from "reactstrap";
// ** Utils
import { selectThemeColors } from "@utils";
import { Link } from "react-router-dom";

const states = [
  "success",
  "danger",
  "warning",
  "info",
  "dark",
  "primary",
  "secondary",
];

const status = {
  1: { title: "Open", color: "light-success" },
  2: { title: "Prepaid", color: "light-warning" },
  3: { title: "Modified", color: "light-danger" },
  4: { title: "Dispute", color: "light-info" },
  5: { title: "Received", color: "light-success" },
};

const index = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [selectedProduct, setSelectedProduct] = useState({});
  const [loader, setLoader] = useState(false);
  const [expandedRows, setExpandedRows] = useState([]);
  // ** Function to handle filter
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const handleQty = (productQty = 0, id = null) => {
    const tableList = [...tableData];

    let productIndex, variantIndex;
    const selectProductList = { ...selectedProduct };
    productIndex = tableList.findIndex((product) =>
      product.orders?.some((ordr) => ordr.orderDetailsID === id)
    );

    if (productIndex !== -1) {
      // Find the index of the specific variant inside varients array
      variantIndex = tableList[productIndex].orders.findIndex(
        (ordr) => ordr.orderDetailsID === id
      );
    }

    if (productIndex !== -1) {
      if (variantIndex !== -1) {
        tableList[productIndex].orders[variantIndex]["productNewQty"] =
          productQty;
      }

      if (!selectProductList[id] && productQty > 0) {
        selectProductList[id] = {
          ...tableList[productIndex].orders[variantIndex],
        };
      } else if (selectProductList[id] && productQty == 0) {
        delete selectProductList[id];
      } else {
        selectProductList[id] = {
          ...tableList[productIndex].orders[variantIndex],
        };
      }

      setSelectedProduct({ ...selectProductList });
      setTableData([...tableList]);
    }
  };

  const handleClick = async () => {
    const expandedOrders = tableData
      .filter((order) => expandedRows.includes(order.orderID)) // only expanded
      .flatMap((product) =>
        product.orders.map((order) => ({
          orderDetailsID: order.orderDetailsID,
          variantID: order.variantID,
          productNewQty:
            order.productNewQty && order.productNewQty > 0
              ? order.productNewQty
              : order.quantity,
          quantity: order.quantity,
        }))
      );

    const data = {
      order_details: expandedOrders,
    };
    setLoader(true);
    try {
      await useJwt.updateOutletOrder(data);
      toast.success("Product on way 🚕");
      toggle();
    } catch (e) {
      console.log("unable to create order", e);
      toast.error("Something went wrong");
    }

    setLoader(false);
    //updateOutletOrder
  };
  const dataToRender = () => {
    if (filteredData.length) return filteredData;
    return tableData;
  };
  const columns = [
    {
      name: "Order ID",
      minWidth: "100px",

      sortable: (row) => row.orderID,
      selector: (row) => row.orderID,
    },
    {
      name: "Date",
      sortable: true,
      minWidth: "150px",
      selector: (row) => row.orderDate,
    },
    {
      name: "Outlet",
      sortable: true,
      minWidth: "250px",
      selector: (row) => row.outlet,
    },

    {
      name: "Order QTY",
      sortable: true,
      minWidth: "150px",
      selector: (row) => row.totalQty,
    },
    {
      name: "Status",
      minWidth: "150px",
      sortable: (row) => status[row.orderStatus].title,
      cell: (row) => {
        return (
          <Badge color={status[row.orderStatus].color} pill>
            {status[row.orderStatus].title}
          </Badge>
        );
      },
    },
    {
      name: "Actions",
      minWidth: "150px",
      allowOverflow: true,
      cell: (row) => {
        return (
          <div className="d-flex">
            <Link
              to={"/invoice/create"}
              state={{
                orderData: row,
              }}
            >
              <Button.Ripple className="round btn-sm" color="primary" outline>
                Generate Invoice
              </Button.Ripple>
            </Link>
          </div>
        );
      },
    },
  ];

  const handleFilter = (e) => {
    const { value } = e.target;
    setSearchValue(value);
    let updatedData = [];
    if (value.length) {
      updatedData = tableData.filter((item) => {
        const startsWith = item.outlet
          .toLowerCase()
          .startsWith(value.toLowerCase());

        const includes = item.outlet
          .toLowerCase()
          .includes(value.toLowerCase());

        if (startsWith) {
          return startsWith;
        } else if (!startsWith && includes) {
          return includes;
        } else return null;
      });
      setFilteredData([...updatedData]);
    }
  };

  // ** Custom Pagination
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel={""}
      nextLabel={""}
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={
        searchValue.length
          ? Math.ceil(filteredData.length / 7)
          : Math.ceil(tableData.length / 7) || 1
      }
      breakLabel={"..."}
      pageRangeDisplayed={2}
      marginPagesDisplayed={2}
      activeClassName="active"
      pageClassName="page-item"
      breakClassName="page-item"
      nextLinkClassName="page-link"
      pageLinkClassName="page-link"
      breakLinkClassName="page-link"
      previousLinkClassName="page-link"
      nextClassName="page-item next-item"
      previousClassName="page-item prev-item"
      containerClassName={
        "pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1"
      }
    />
  );

  //** Fetch Table List */
  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getOutletOrder();

        setTableData(data.outlet_orders);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);
  return (
    <Card>
      <CardHeader>
        <h3 tag="h4" className="fw-bolder">
          Orders
        </h3>
      </CardHeader>
      <CardHeader className="border-top border-bottom mb-1">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 w-100">
          <div className="flex-grow-1 d-flex align-items-center">
            <InputGroup className="">
              <InputGroupText>
                <Search size={14} />
              </InputGroupText>
              <Input
                placeholder="search..."
                id="search-input"
                type="text"
                value={searchValue}
                onChange={handleFilter}
              />
            </InputGroup>
          </div>

          <div className="d-flex gap-1 flex-grow-1">
            <div className="flex-1 w-sm-100 flex-grow-1">
              <Flatpickr
                className="form-control"
                placeholder="Date"
                id="default-picker"
                options={{
                  maxDate: new Date(),
                }}
              />
            </div>
            <div className="flex-grow-1">
              <Select
                theme={selectThemeColors}
                className="react-select"
                classNamePrefix="select"
                placeholder="Status"
                // defaultValue={colourOptions[0]}
                // options={colourOptions}
                isClearable={false}
              />
            </div>
          </div>
        </div>
      </CardHeader>

      <div className="react-dataTable">
        <DataTable
          noHeader
          pagination
          data={dataToRender()}
          expandableRows
          columns={columns}
          expandOnRowClicked
          className="react-dataTable"
          sortIcon={<ChevronDown size={10} />}
          paginationComponent={CustomPagination}
          paginationDefaultPage={currentPage + 1}
          expandableRowsComponent={ExpandableTable}
          expandableRowsComponentProps={{ handleQty, handleClick }}
          paginationRowsPerPageOptions={[10, 25, 50, 100]}
          onRowExpandToggled={(expanded, row) => {
            if (expanded) {
              setExpandedRows((prev) => [...prev, row.orderID]);
            } else {
              setExpandedRows((prev) =>
                prev.filter((id) => id !== row.orderID)
              );
            }
          }}
        />
      </div>
    </Card>
  );
};

export default index;
