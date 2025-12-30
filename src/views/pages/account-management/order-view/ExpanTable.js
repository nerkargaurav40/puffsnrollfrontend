import React, { useState, useEffect, Fragment } from "react";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { ChevronDown, Plus, Minus } from "react-feather";
import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardTitle,
  CardHeader,
  Badge,
} from "reactstrap";
import "@styles/react/apps/app-ecommerce.scss";
import InputNumber from "rc-input-number";
import toast from "react-hot-toast";
const ExpanTable = (props) => {
  const { data, handleQty, handleClick } = props;

  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [tableData, setTableData] = useState(data.orders);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const dataToRender = () => {
    if (filteredData.length) return filteredData;
    return data.orders;
  };
  const handleFilter = (e) => {
    const { value } = e.target;
    setSearchValue(value);
  };

  /* const handleQty = (productQty = 0, isVarient = 0, uid = null) => {
    const tableList = [...tableData];
    let productIndex, variantIndex;
    console.log(tableList);
    const selectProductList = { ...selectedProduct };
    const index = tableList.findIndex((product) => product.uid === uid);
  }; */

  const status = {
    1: { title: "Pending", color: "light-success" },

    2: { title: "Modified", color: "light-danger" },

    3: { title: "Done", color: "light-success" },
  };

  const columns = [
    {
      name: "Product Name",
      sortable: true,
      minWidth: "200px",
      sortField: "weight",
      selector: (row) => row.variant,
      cell: (row) => <span className="text-capitalize">{row.variant}</span>,
    },
    {
      name: "Qty",
      sortable: true,
      minWidth: "150px",
      sortField: "unit",
      selector: (row) => row.quantity,
      cell: (row) => <span>{row.quantity}</span>,
    },
    {
      name: "Rate",
      sortable: true,
      minWidth: "150px",
      sortField: "price",
      selector: (row) => row?.rate,
      cell: (row) => <span className="text-capitalize">{row?.rate}</span>,
    },
    {
      name: "Status",
      minWidth: "150px",
      sortable: (row) => status[row.orderProductStatus].title,
      cell: (row) => {
        return (
          <Badge color={status[row.orderProductStatus].color} pill>
            {status[row.orderProductStatus].title}
          </Badge>
        );
      },
    },
    {
      name: "Supply Quantity",
      sortable: true,
      minWidth: "150px",
      sortField: "qty",
      cell: (row, index) => (
        <InputNumber
          min={0}
          max={10}
          value={row.productNewQty ?? row.quantity}
          onChange={(count) => handleQty(count, row.orderDetailsID)}
          upHandler={<Plus />}
          downHandler={<Minus />}
          id="min-max-number-input"
          disabled={row.orderProductStatus !== 1}
        />
      ),
    },
  ];
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=""
      nextLabel=""
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={
        searchValue.length
          ? Math.ceil(filteredData.length / 7)
          : Math.ceil(data.length / 7) || 1
      }
      breakLabel="..."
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
      containerClassName="pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1"
    />
  );
  return (
    <Fragment>
      <Card>
        <CardHeader className="border-bottom">
          <CardTitle tag="h4">Order</CardTitle>
        </CardHeader>
        <Row className="mx-0 mt-1 mb-50">
          <Col className="d-flex mt-sm-0 mt-1" sm="6">
            <Label className="me-1" for="search-input">
              Search By Name
            </Label>
            <Input
              className="dataTable-filter"
              type="text"
              bsSize="sm"
              id="search-input"
              value={searchValue}
              onChange={handleFilter}
            />
          </Col>
          <Col className="d-flex mt-sm-0 mt-1" sm="6">
            <Button color={"primary"} onClick={handleClick}>
              Update
            </Button>
          </Col>
        </Row>
        <div className="react-dataTable">
          <DataTable
            noHeader
            //pagination
            columns={columns}
            //paginationPerPage={rowsPerPage}
            className="react-dataTable"
            sortIcon={<ChevronDown size={10} />}
            //paginationComponent={CustomPagination}
            //paginationDefaultPage={currentPage + 1}
            // selectableRowsComponent={BootstrapCheckbox}

            data={dataToRender()}
            progressComponent={"loading..."}
          />
        </div>
      </Card>
    </Fragment>
  );
};

export default ExpanTable;
