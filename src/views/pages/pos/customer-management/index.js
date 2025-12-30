import React, { useEffect, useState, forwardRef, Fragment } from "react";

import "@styles/react/libs/tables/react-dataTable-component.scss";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, useForm } from "react-hook-form";
// ** Utils
import { isObjEmpty } from "@utils";
import { Link } from "react-router-dom";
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
  Eye,
} from "react-feather";
import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardBody,
  CardText,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  FormGroup,
  CardTitle,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown,
  Badge,
} from "reactstrap";

const index = () => {
  const [tableData, setTableData] = useState([]);
  const [editRowData, setEditRowData] = useState({});
  const [openFormModal, setOpenFormModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
    setValue,
    getValues,
    setError,
  } = useForm({});
  const columns = [
    {
      name: "Customer Name",
      sortable: true,
      minWidth: "300px",
      sortField: "fullName",
      selector: (row) => row.first_name + " " + row.last_name,
      cell: (row) => (
        <span className="text-capitalize">
          {row.first_name + " " + row.last_name}
        </span>
      ),
    },
    {
      name: "Email",
      sortable: true,
      minWidth: "172px",
      sortField: "email",
      selector: (row) => row.email,
      cell: (row) => <span className="text-capitalize">{row.email}</span>,
    },
    {
      name: "Phone No",
      minWidth: "138px",
      sortable: true,
      sortField: "mobile",
      selector: (row) => row.mobile,
      cell: (row) => <span className="text-capitalize">{row.mobile}</span>,
    },

    {
      name: "Edit",
      minWidth: "138px",
      sortable: true,
      sortField: "status",
      selector: (row) => row.status,
      cell: (row) => (
        <div className="d-flex gap-1">
          <Button.Ripple
            className="btn-icon btn-sm"
            color="flat-secondary"
            onClick={() => toggle(row)}
          >
            <Edit size={14} />
          </Button.Ripple>
          {/* <Link
            to={{
              pathname: "/pos/customerinfo",
              state: { custInfo: row }, // Pass uid in state
            }}
          > */}
          <Link
            to="/pos/customerinfo"
            state={{ custInfo: row }} // ✅ Correct way to pass state
          >
            <Button.Ripple color="flat-secondary" className="btn-icon btn-sm">
              <Eye size={14} />
            </Button.Ripple>
          </Link>
        </div>
      ),
    },
  ];
  const onSubmit = async (data) => {
    const formData = new FormData();

    Object.keys(data).map((key) => {
      if (data[key]) formData.append(key, data[key]);
    });
    formData.append("password", "123456");

    formData.append("user_type", 7);
    if (data.uid) {
      const resData = await useJwt.updateUser(data.uid, formData);
    } else {
      const resData = await useJwt.addUser(formData);
    }
    toggle();
    location.reload();
  };
  const handleFilter = (e) => {
    const value = e.target.value.trim().toLowerCase();
    let updatedData = [];

    setSearchValue(value);

    if (value.length) {
      updatedData = tableData.filter((item) => {
        const firstName = item.first_name ? item.first_name.toLowerCase() : "";
        const lastName = item.last_name ? item.last_name.toLowerCase() : "";
        const email = item.email ? item.email.toLowerCase() : "";
        const mobile = item.mobile ? item.mobile.toLowerCase() : "";

        return (
          firstName.startsWith(value) ||
          lastName.startsWith(value) ||
          email.startsWith(value) ||
          mobile.startsWith(value) ||
          firstName.includes(value) ||
          lastName.includes(value) ||
          email.includes(value) ||
          mobile.includes(value)
        );
      });
    }

    setFilteredData(updatedData);
  };
  // ** Function to handle Pagination
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  // ** Custom Pagination
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=""
      nextLabel=""
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={
        searchValue.length
          ? Math.ceil(filteredData.length / 7)
          : Math.ceil(tableData.length / 7) || 1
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
  const toggle = (row = {}) => {
    if (!isObjEmpty(row)) {
      reset(row);
      //setEditRowData(row);
    } else reset({}); //setEditRowData({});
    setOpenFormModal(!openFormModal);
  };
  async function getAllCustomer() {
    try {
      const { data } = await useJwt.getAllUser();
      setTableData(data);
    } catch (e) {}
  }
  useEffect(() => {
    getAllCustomer();
  }, []);
  return (
    <div>
      <Card>
        <CardBody>
          <Row className="justify-content-end mx-0">
            <Col className="mt-1" md="4" sm="12">
              <CardText tag={"h3"}>Customer List </CardText>
            </Col>
            <Col
              className="d-flex align-items-center justify-content-end mt-1"
              md="4"
              sm="12"
            >
              <Label className="me-1" for="search-input">
                Search
              </Label>
              <Input
                className="dataTable-filter mb-50"
                type="text"
                bsSize="sm"
                id="search-input"
                value={searchValue}
                onChange={handleFilter}
              />
            </Col>
            <Col className="mt-1" md="4" sm="12">
              <Button.Ripple outline color="primary" onClick={() => toggle()}>
                <Plus size={14} />
                <span className="align-middle ms-25">Customer</span>
              </Button.Ripple>
            </Col>
          </Row>
        </CardBody>
      </Card>
      <Card>
        <Fragment>
          <div className="react-dataTable react-dataTable-selectable-rows">
            <DataTable
              noHeader
              pagination
              columns={columns}
              paginationPerPage={7}
              className="react-dataTable"
              sortIcon={<ChevronDown size={10} />}
              paginationComponent={CustomPagination}
              paginationDefaultPage={currentPage + 1}
              data={searchValue.length ? filteredData : tableData}
              progressComponent={"loading..."}
            />
          </div>
        </Fragment>
      </Card>

      <Modal isOpen={openFormModal} toggle={toggle}>
        <ModalHeader toggle={toggle}>New Customer</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-1">
              <Label for="first_name">First Name *</Label>
              <Controller
                control={control}
                name="first_name"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="first_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="last_name">Last Name *</Label>
              <Controller
                control={control}
                name="last_name"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="last_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="mobile">Phone *</Label>
              <Controller
                control={control}
                name="mobile"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="mobile"
                      maxlength="10"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="email">Email *</Label>
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="email"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="Address">Address</Label>
              <Controller
                control={control}
                name="Address"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="textarea"
                      invalid={!!fieldState?.error}
                      id="Address"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <Col sm="12">
              <div className="d-flex">
                <Button className="me-1" color="primary" type="submit">
                  Submit
                </Button>
                <Button outline color="secondary" type="reset">
                  Reset
                </Button>
              </div>
            </Col>
          </Form>
        </ModalBody>
        {/* <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            Cancel
          </Button>
          <Button type="submit" color="primary">
            Create Customer
          </Button>
        </ModalFooter> */}
      </Modal>
    </div>
  );
};

export default index;
