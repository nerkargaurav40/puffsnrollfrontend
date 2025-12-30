// ** React Imports
import { Fragment, useState, forwardRef } from "react";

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
} from "reactstrap";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className="form-check">
    <Input type="checkbox" ref={ref} {...props} />
  </div>
));

const productTypeList = {
  1: "Finished Goods",
  2: "Non Finished Goods",
};
const index = (props) => {
  //** props
  const { data, editData } = props;
  // ** States
  const [modal, setModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const columns = [
    {
      name: "Company Name",
      sortable: true,
      minWidth: "300px",
      sortField: "fullName",
      selector: (row) => row.companyName,
      cell: (row) => <span className="text-capitalize">{row.companyName}</span>,
    },
    {
      name: "Email",
      sortable: true,
      minWidth: "172px",
      sortField: "role",
      selector: (row) => row.email,
      cell: (row) => <span className="text-capitalize">{row.email}</span>,
    },
    {
      name: "Phone No",
      minWidth: "138px",
      sortable: true,
      sortField: "currentPlan",
      selector: (row) => row.phoneNo,
      cell: (row) => <span className="text-capitalize">{row.phoneNo}</span>,
    },
    {
      name: "Supply Type",
      minWidth: "230px",
      sortable: true,
      sortField: "billing",
      selector: (row) => row?.vendorSupplyType?.supplyTypeName,
      cell: (row) => (
        <span className="text-capitalize">
          {productTypeList[row.vendorSupplyType]}
        </span>
      ),
      /* cell: (row) => (
        
        <span className="text-capitalize">
          {console.log(row?.vendorSupplyType?.supplyTypeName)}
          {row?.vendorSupplyType?.supplyTypeName}
        </span>
      ), */
    },

    {
      name: "Edit",
      minWidth: "138px",
      sortable: true,
      sortField: "status",
      selector: (row) => row.status,
      cell: (row) => (
        <Button.Ripple
          className="btn-icon btn-sm"
          color="flat-secondary"
          onClick={() => editData(row)}
        >
          <Edit size={14} />
        </Button.Ripple>
      ),
    },
  ];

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
  return (
    <Fragment>
      <div className="react-dataTable react-dataTable-selectable-rows">
        <DataTable
          noHeader
          pagination
          selectableRows
          columns={columns}
          paginationPerPage={7}
          className="react-dataTable"
          sortIcon={<ChevronDown size={10} />}
          paginationComponent={CustomPagination}
          paginationDefaultPage={currentPage + 1}
          selectableRowsComponent={BootstrapCheckbox}
          data={searchValue.length ? filteredData : data}
          progressComponent={"loading..."}
        />
      </div>
    </Fragment>
  );
};

export default index;
