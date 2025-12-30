// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";

// ** Table Data & Columns
// import { data, columns } from '../data'

// ** Add New Modal Component
// import AddNewModal from './AddNewModal'

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";

import useJwt from "@src/auth/jwt/useJwt";

import { orderStatusList } from "./utils";

// ** Third Party Components
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import {
  ChevronDown,
  Share,
  Printer,
  FileText,
  File,
  Grid,
  Copy,
  Plus,
  Link,
  Edit,
  Trash,
  Info,
} from "react-feather";

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Input,
  Label,
  Button,
  CardTitle,
  CardHeader,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  UncontrolledButtonDropdown,
  Badge,
  CardText,
} from "reactstrap";
import OrderPriview from "./OrderPriview";
import ExpanTable from "../../tables/data-tables/basic/ExpanTable";

const colors = {
  1: "light-success",
  2: "light-warning",
  3: "light-primary",
};

const DataTableWithButtons = () => {
  // ** States
  const [modal, setModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [data, setData] = useState([]);
  const [selectedRow, setSelectedRow] = useState({
    list: [],
    uid: "",
    row: {},
  });
  const MySwal = withReactContent(Swal);
  const handleDelete = async (record) => {
    try {
      const result = await MySwal.fire({
        title: "Delete!",
        text: `Are you sure you want to delete this order?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        const response = await useJwt.deleteOutletOrder(record.orderID);
        if (response.status === 204) {
          await MySwal.fire(
            "Deleted!",
            "Your Order has been deleted.",
            "success"
          );
        }
        window.location.reload();
      }
    } catch (error) {
      console.error("Error deleting Order:", error);
      MySwal.fire(
        "Error!",
        error.response.data.error +
          orderStatusList[error.response.data.orderStatus],
        "error"
      );
    }
  };
  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  // ** Function to handle Modal toggle
  const handleModal = () => setModal(!modal);

  const handleRowSelect = (row) => {
    const tempStore = { ...selectedRow };
    tempStore["list"] = row.order_details.map((order) => ({}));
    handleModal();
  };

  // ** Function to handle filter
  const handleFilter = (e) => {
    const value = e.target.value;
    let updatedData = [];
    setSearchValue(value);

    const status = {
      1: { title: "Current", color: "light-primary" },
      2: { title: "Professional", color: "light-success" },
      3: { title: "Rejected", color: "light-danger" },
      4: { title: "Resigned", color: "light-warning" },
      5: { title: "Applied", color: "light-info" },
    };

    if (value.length) {
      updatedData = data.filter((item) => {
        const startsWith =
          item.full_name.toLowerCase().startsWith(value.toLowerCase()) ||
          item.post.toLowerCase().startsWith(value.toLowerCase()) ||
          item.email.toLowerCase().startsWith(value.toLowerCase()) ||
          item.age.toLowerCase().startsWith(value.toLowerCase()) ||
          item.salary.toLowerCase().startsWith(value.toLowerCase()) ||
          item.start_date.toLowerCase().startsWith(value.toLowerCase()) ||
          status[item.status].title
            .toLowerCase()
            .startsWith(value.toLowerCase());

        const includes =
          item.full_name.toLowerCase().includes(value.toLowerCase()) ||
          item.post.toLowerCase().includes(value.toLowerCase()) ||
          item.email.toLowerCase().includes(value.toLowerCase()) ||
          item.age.toLowerCase().includes(value.toLowerCase()) ||
          item.salary.toLowerCase().includes(value.toLowerCase()) ||
          item.start_date.toLowerCase().includes(value.toLowerCase()) ||
          status[item.status].title.toLowerCase().includes(value.toLowerCase());

        if (startsWith) {
          return startsWith;
        } else if (!startsWith && includes) {
          return includes;
        } else return null;
      });
      setFilteredData(updatedData);
      setSearchValue(value);
    }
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

  //** Function to update row */
  const handleUpdate = async (data) => {
    try {
    } catch (e) {}
  };

  const dateViseActions = (data) => {
    if (data) {
      return <Fragment></Fragment>;
    } else {
      return <Fragment></Fragment>;
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getOrder();
        setData(data);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  const columns = [
    {
      name: "Order Id",
      sortable: true,
      minWidth: "350px",
      cell: ({ orderID }) => orderID,
      selector: (row) => row.orderID,
    },

    {
      sortable: true,
      minWidth: "350px",
      name: "Status",
      cell: ({ orderStatus }) => {
        return (
          <Badge pill color={colors[orderStatus]} className="text-capitalize">
            {orderStatusList[orderStatus]}
          </Badge>
        );
      },
    },
    {
      sortable: true,
      minWidth: "350px",
      name: "Created Date",
      selector: (row) => row.orderDate,
      cell: ({ orderDate }) => orderDate,
    },
    {
      name: "Actions",
      cell: (row) => {
        return formattedDate > row.orderDate || row.orderStatus !== 1 ? null : (
          <div className="d-flex align-items-center permissions-actions">
            <Button
              size="sm"
              color="transparent"
              className="btn btn-icon"
              onClick={() => handleDelete(row)}
            >
              <Trash className="font-medium-2" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <Fragment>
      <Card>
        <Row className="justify-content-end mx-0">
          <Col className="mt-1" md="6" sm="12">
            <CardText tag={"h3"}>Genereted Order </CardText>
          </Col>
          <Col
            className="d-flex align-items-center justify-content-end mt-1"
            md="6"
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
        </Row>
        <div className="react-dataTable react-dataTable-selectable-rows">
          <DataTable
            noHeader
            pagination
            // selectableRows
            expandableRows
            columns={columns}
            paginationPerPage={7}
            className="react-dataTable"
            sortIcon={<ChevronDown size={10} />}
            paginationComponent={CustomPagination}
            paginationDefaultPage={currentPage + 1}
            // selectableRowsComponent={BootstrapCheckbox}
            expandableRowsComponent={ExpanTable}
            paginationRowsPerPageOptions={[10, 25, 50, 100]}
            data={searchValue.length ? filteredData : data}
          />
        </div>
      </Card>
      <OrderPriview
        isOpen={modal}
        toggle={handleModal}
        data={selectedRow.list}
        action={handleUpdate}
      />
    </Fragment>
  );
};

export default DataTableWithButtons;
