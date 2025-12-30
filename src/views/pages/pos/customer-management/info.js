import { React, useEffect, Fragment, useState } from "react";
import { useLocation } from "react-router-dom";
import DataTable from "react-data-table-component";
import { useForm, Controller } from "react-hook-form";
import { ChevronDown, Search } from "react-feather";
import ReactPaginate from "react-paginate";
import Flatpickr from "react-flatpickr";
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";

import {
  Row,
  Col,
  Form,
  Card,
  Input,
  InputGroup,
  InputGroupText,
  Label,
  Button,
  CardBody,
  CardTitle,
  CardHeader,
  FormFeedback,
} from "reactstrap";
import useJwt from "@src/auth/jwt/useJwt";
import { Link } from "react-router-dom";
import ExpandableTable from "../../user-order/ExpanTable";
function info() {
  const location = useLocation();
  const { custInfo } = location.state || {};
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(custInfo);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const {
    control,
    setError,
    handleSubmit,
    formState: { errors },
  } = useForm({});
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);

    await useJwt
      .getCustomerOrder({ customer_uid: custInfo.uid })
      .then((res) => {
        isLoad = !isLoad;

        setData(res.data);
      })
      .catch((err) => {
        isLoad = !isLoad;
        console.log(err.response);
      });
    setIsLoading(isLoad);
  };
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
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
      name: "User Name",
      sortable: true,
      minWidth: "250px",
      selector: (row) => row.userDetails.name,
    },

    {
      name: "Order Amount",
      sortable: true,
      minWidth: "150px",
      selector: (row) => row.totalAmount,
    },
    {
      name: "Actions",
      minWidth: "150px",
      allowOverflow: true,
      cell: (row) => {
        console.log(row);

        return (
          <div className="d-flex">
            <Link
              to={"/pos/print"}
              state={{
                orderData: row,
              }}
            >
              <Button.Ripple className="round btn-sm" color="primary" outline>
                Invoice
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
      updatedData = data.filter((item) => {
        const startsWith = item.userDetails.name
          .toLowerCase()
          .startsWith(value.toLowerCase());

        const includes = item.userDetails.name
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
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel={""}
      nextLabel={""}
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={Math.ceil(dataToRender().length / 10) || 1}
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
  const dataToRender = () => {
    if (!Array.isArray(data)) return []; // Ensure data is an array
    if (filteredData.length) return filteredData;
    return data;
  };
  useEffect(() => {
    getTableData();
  }, []);
  return (
    <Fragment>
      <Card>
        <CardHeader className="border-bottom">
          <CardTitle tag="h4">Profile Details</CardTitle>
        </CardHeader>
        <CardBody className="py-2 my-25">
          <Row>
            <Col sm="6" className="mb-1">
              <Label className="form-label" for="firstName">
                First Name
              </Label>
              <Controller
                name="firstName"
                control={control}
                render={({ field }) => (
                  <Input
                    id="firstName"
                    placeholder="John"
                    invalid={errors.first_name && true}
                    {...field}
                    readOnly={true}
                    defaultValue={data.first_name}
                  />
                )}
              />
            </Col>
            <Col sm="6" className="mb-1">
              <Label className="form-label" for="lastName">
                Last Name
              </Label>
              <Controller
                name="lastName"
                control={control}
                render={({ field }) => (
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    invalid={errors.last_name && true}
                    {...field}
                    readOnly={true}
                    defaultValue={data.last_name}
                  />
                )}
              />
            </Col>
            <Col sm="6" className="mb-1">
              <Label className="form-label" for="emailInput">
                E-mail
              </Label>
              <Input
                id="emailInput"
                type="email"
                name="email"
                placeholder="Email"
                defaultValue={data.email}
                readOnly={true}
              />
            </Col>
            <Col sm="6" className="mb-1">
              <Label className="form-label" for="phNumber">
                Phone Number
              </Label>
              <Input
                id="phNumber"
                name="phNumber"
                className="form-control"
                placeholder="1 234 567 8900"
                defaultValue={data.mobile}
                readOnly={true}
              />
            </Col>
            <Col sm="6" className="mb-1">
              <Label className="form-label" for="address">
                Address
              </Label>
              <Input
                type="textarea"
                id="address"
                name="address"
                placeholder="12, Business Park"
                defaultValue={data.Address}
                readOnly={true}
              />
            </Col>
          </Row>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          <h3 tag="h4" className="fw-bolder">
            Customer Orders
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
                  className="dataTable-filter"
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
                  onChange={handleFilter}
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
    </Fragment>
  );
}

export default info;
