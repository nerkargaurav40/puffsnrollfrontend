import React, { useState, useEffect } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import ReactPaginate from "react-paginate";
import ExpandableTable from "./ExpanTable";
import { ChevronDown, Search } from "react-feather";
import DataTable from "react-data-table-component";
import Flatpickr from "react-flatpickr";
import Select from "react-select";
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";
import {
  Card,
  CardHeader,
  CardTitle,
  Input,
  InputGroup,
  InputGroupText,
  Row,
  Col,
  Badge,
  Button,
} from "reactstrap";
import { selectThemeColors } from "@utils";
import { Link } from "react-router-dom";
function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  
  
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };
  const dataToRender = () => {
    if (filteredData.length) return filteredData;
    return tableData;
  };
  const columns = [
    {
      name: "Order ID",
      minWidth: "100px",

      sortable: (row) => row.ordered_id,
      selector: (row) => row.ordered_id,
    },
    {
      name: "User Name",
      minWidth: "100px",

      sortable: (row) => row.user.first_name,
      selector: (row) => row.user.first_name,
    },
    
    {
      name: "Amount",
      sortable: true,
      minWidth: "100px",
      selector: (row) => row.total_amount,
    },

    {
      name: "Discount",
      sortable: true,
      minWidth: "100px",
      selector: (row) => row.discount_value,
    },

    {
      name: "Advanced Pay",
      sortable: true,
      minWidth: "100px",
      selector: (row) => row.advanced_payment,
    },
    {
      name: "Remaining Amount",
      sortable: true,
      minWidth: "100px",
      selector: (row) => row.remaining_amount,
    },
    {
        name: "Order Delivery Date",
        sortable: true,
        minWidth: "100px",
        selector: (row) => row.order_delivery,
    },
    /* {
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
    }, */
    {
      name: "Actions",
      minWidth: "250px",
      allowOverflow: true,
      cell: (row) => {
        return (
          <div className="d-flex">
            <Link
              to={"/custom/view"}
              state={{
                orderData: row,
              }}
            >
              <Button.Ripple className="round btn-sm" color="primary" outline>
                View Order
              </Button.Ripple>
            </Link>

            <Link
              to={"/custom/print"}
              state={{
                orderData: row,
              }}
            >
              <Button.Ripple className="round btn-sm" color="primary" outline>
                Print
              </Button.Ripple>
            </Link>
          </div>
        );
      },
    },
  ];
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
  //** Fetch Table List */
  useEffect(() => {
    (async () => {
      
      try {
        const { data } = await useJwt.getCustomOrder();

        setTableData(data);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);
  return (
    <Card>
      <CardHeader>
        <h3 tag="h4" className="fw-bolder">
          Customize Order List
        </h3>
        <Row>
            <Col sm={12} md={6}>
                <Link to={"/custom/orderAdd"}>
                    <Button color="primary" size="sm" >
                    Create Order
                    </Button>
                </Link>
            </Col>
        </Row>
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
          paginationRowsPerPageOptions={[10, 25, 50, 100]}
        />
      </div>
    </Card>
  );
}

export default Index;
