// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";

import Avatar from "@components/avatar";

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
import { useNavigate } from "react-router-dom";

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
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [record, setRecord] = useState([...data]);
  const navigate = useNavigate();

  const columns = [
    {
      name: "Product Name",
      sortable: true,
      minWidth: "300px",
      sortField: "fullName",
      selector: (row) => row.productName,
      cell: (row) => <span className="text-capitalize">{row.productName}</span>,
    },
    {
      name: "Product Image",
      sortable: true,
      minWidth: "172px",
      sortField: "role",
      selector: (row) => row.productImage,
      cell: (row) => <Avatar img={row.productImage} size="lg" />,
    },

    {
      name: "Product MRP",
      minWidth: "230px",
      sortable: true,
      sortField: "billing",
      selector: (row) => row?.productMRP,
      cell: (row) => <span className="text-capitalize">{row?.productMRP}</span>,
    },
    {
      name: "Vendors Name",
      minWidth: "138px",
      sortable: true,
      sortField: "vendors",
      selector: (row) => row.vendors,
      cell: (row) => (
        <span className="text-capitalize">
          {row.vendors && row.vendors.length > 0
            ? row.vendors.map((vendor) => vendor.companyName).join(" | ")
            : "No Vendors Available"}
        </span>
      ),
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
          onClick={() => editData(row.id)}
        >
          <Edit size={14} />
        </Button.Ripple>
      ),
    },
  ];

  const dataRender = () => (filteredData.length ? filteredData : record);

  const handleFilter = (event) => {
    const { value } = event.target;

    if (!value) setFilteredData([]);

    const restData = [...record].filter((data) => {
      const { productName, vendors } = data;
      const searchValue = value.toLowerCase();
      const productMatch = productName.toLowerCase().includes(searchValue);
      const vendorMatch =
        Array.isArray(vendors) && vendors.length > 0
          ? vendors.some((vendor) =>
              vendor.companyName.toLowerCase().includes(searchValue)
            )
          : false;

      return productMatch || vendorMatch;

      //if (productName.toLowerCase().includes(value.toLowerCase())) return data;
    });
    console.log({ restData });

    setFilteredData(restData);
  };
  // ** Function to handle Pagination
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  useEffect(() => {
    console.log(filteredData);
  }, [filteredData]);

  useEffect(() => {
    setRecord(data);
  }, [data]);
  // ** Custom Pagination
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel=""
      nextLabel=""
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={
        filteredData.length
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
      <Input
        type="text"
        name="searchProduct"
        id="searchProduct"
        placeholder="Search Product"
        onChange={handleFilter}
      />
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
          data={dataRender()}
          progressComponent={"loading..."}
        />
      </div>
    </Fragment>
  );
};

export default index;
