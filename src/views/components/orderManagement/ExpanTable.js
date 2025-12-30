// ** React Imports
import { Fragment, useState, forwardRef } from "react";
import toast from "react-hot-toast";
// ** Third Party Components
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import {
  ChevronDown,
  Share,
  Printer,
  FileText,
  File,
  Grid,
  Copy,
  Plus,
  Edit,
  Minus,
  Search,
} from "react-feather";
import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardTitle,
  CardHeader,
} from "reactstrap";
import "@styles/react/apps/app-ecommerce.scss";
import useJwt from "@src/auth/jwt/useJwt";
import InputNumber from "rc-input-number";
const ExpanTable = (props) => {
  const { data, handleQty } = props;
  console.log(data);

  const [loader, setLoader] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(7);

  const dataToRender = () => {
    if (filteredData.length) return filteredData;
    return data.variants;
  };

  const columns = [
    {
      name: "Weight",
      sortable: true,
      minWidth: "200px",
      sortField: "weight",
      selector: (row) => row.weight,
      cell: (row) => <span className="text-capitalize">{row.weight}</span>,
    },
    {
      name: "Unit",
      sortable: true,
      minWidth: "150px",
      sortField: "unit",
      selector: (row) => row.unit,
      cell: (row) => <span>{row.unit}</span>,
    },
    {
      name: "Rate",
      sortable: true,
      minWidth: "150px",
      sortField: "price",
      selector: (row) => row?.price,
      cell: (row) => <span className="text-capitalize">{row?.price}</span>,
    },
    {
      name: "Quantity",
      sortable: true,
      minWidth: "150px",
      sortField: "qty",
      cell: (row, index) => (
        <InputNumber
          min={0}
          max={10}
          value={row.productVarientsQty}
          onChange={(count) => handleQty(count, 1, row.uid)}
          upHandler={<Plus />}
          downHandler={<Minus />}
          id="min-max-number-input"
        />
      ),
    },
  ];

  const handleFilter = (e) => {
    const { value } = e.target;
    setSearchValue(value);
    let updatedData = [];
    const tableData = data.orderDetails;
    if (value.length) {
      updatedData = tableData.filter((item) => {
        const startsWith = item.productName
          .toLowerCase()
          .startsWith(value.toLowerCase());

        const includes = item.productName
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

  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const handlePerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value));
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
        </Row>
        <div className="react-dataTable">
          <DataTable
            noHeader
            pagination
            columns={columns}
            paginationPerPage={rowsPerPage}
            className="react-dataTable"
            sortIcon={<ChevronDown size={10} />}
            paginationComponent={CustomPagination}
            paginationDefaultPage={currentPage + 1}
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
