import React, { useEffect, useState, Fragment } from "react";
import toast from "react-hot-toast";
import ExpandableTable from "./ExpanTable";
// ** Third Party Components
import ReactPaginate from "react-paginate";
import { ChevronDown, Search } from "react-feather";
import DataTable from "react-data-table-component";

// ** Third Party Components
import Flatpickr from "react-flatpickr";
import Select from "react-select";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";

// ** Reactstrap Imports
import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  Input,
  InputGroup,
  InputGroupText,
  Row,
  Button,
} from "reactstrap";
import { Link } from "react-router-dom";
import useJwt from "@src/auth/jwt/useJwt";
// ** Utils
import { selectThemeColors } from "@utils";
const status = {
  Delivered: { title: "Delivered", color: "light-success" },
  Confirmed: { title: "Confirmed", color: "light-primary" },
  Order_Placed: { title: "Order Placed", color: "light-warning" },
  Packed: { title: "Packed", color: "light-danger" },
  Cancelled: { title: "Cancelled", color: "light-danger" },
  Dispatch: { title: "Dispatch", color: "light-warning" },
};

const statusArr = [
  { value: "D", label: "Delivered" },
  { value: "Cn", label: "Confirmed" },
  { value: "O", label: "Order Placed" },
  { value: "P", label: "Packed" },
  { value: "X", label: "Cancelled" },
  { value: "S", label: "Dispatch" },
];

function index() {
  // ** State
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  // ** Function to handle filter
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };
  const options = statusArr.map((op) => (
    <option key={op.value} value={op.value}>
      {op.label}
    </option>
  ));
  const columns = [
    {
      name: "Order ID",
      minWidth: "90px",

      sortable: (row) => row.orderID,
      selector: (row) => row.orderID,
    },
    {
      name: "Date",
      sortable: true,
      minWidth: "90px",
      selector: (row) => row.orderDate,
    },
    {
      name: "User Name",
      sortable: true,
      minWidth: "150px",
      selector: (row) => row.userDetails.name,
    },

    {
      name: "Amount",
      sortable: true,
      minWidth: "80px",
      selector: (row) => row.totalAmount,
    },
    {
      name: "Status",
      minWidth: "80px",
      sortable: (row) => row.orderStatus.title,
      cell: (row) => {
        return (
          <select
            defaultValue={row.orderStatus} // Set the default value here
            onChange={(e) => handleStatusChange(e, row.id)} // Pass orderID to the handler
          >
            {statusArr.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        );
      },
    },
    {
      name: "Actions",
      minWidth: "200px",
      allowOverflow: true,
      cell: (row) => {
        return (
          <>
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
          
            <br />
            {row.orderStatus == "D" || row.orderStatus =="Cn" ?(null): (
              <Link
                to={"/pos/edit"}
                state={{
                  orderData: row,
                }}
              >
                <Button.Ripple className="round btn-sm" color="primary" outline>
                  Edit Bill
                </Button.Ripple>
              </Link> 
            )}
          </div>
          </>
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

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const formatDate = (date) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = (`0${d.getMonth() + 1}`).slice(-2); // zero-padded
    const day = (`0${d.getDate()}`).slice(-2);
    return `${year}-${month}-${day}`; // returns YYYY-MM-DD
  };

  const handleDateChange = (date) => {
    console.log(date[0]);
    
    setSelectedDate(date[0]); // Flatpickr gives an array
  };

  const handleStatusChangeFilter = (selectedOption) => {
    setSelectedStatus(selectedOption?.value || null);
  };

  const handleStatusChange = (e, orderID) => {
    const newStatus = e.target.value;
    setIsLoading(true);
    try {
      if (newStatus) {
        MySwal.fire({
          title: "Are you sure?",
          text: "You won't be change to status this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, change it!",
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-danger ms-1",
          },
          buttonsStyling: false,
        }).then(function (result) {
          console.log(result);
          if (result.value) {
            useJwt
              .updateOrderStatus(orderID, {
                status: newStatus, // Send the selected status
              })
              .then((res) => {
                if (res) {
                  MySwal.fire({
                    icon: "success",
                    title: "Updated!",
                    text: "Your record has been updated.",
                    customClass: {
                      confirmButton: "btn btn-success",
                    },
                  });
                }
                location.reload();
              })
              .catch((err) => {
                console.log(err?.response);
              });
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
            MySwal.fire({
              title: "Cancelled",
              text: "Your record is safe :)",
              icon: "error",
              customClass: {
                confirmButton: "btn btn-success",
              },
            });
            location.reload();
          }
        });
      }
    } catch (error) {
      toast.error("Error updating status:", error);
    }
  };

  // ** Custom Pagination
  const CustomPagination = () => (
    
    <ReactPaginate
      previousLabel={""}
      nextLabel={""}
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={Math.ceil(dataToRender().length / 7) || 1}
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
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getCustOrder()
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
  const dataToRender = () => {
    console.log(filteredData);
    console.log(filteredData.length);
    
    
    if (filteredData) return filteredData;
    return data;
  };
  useEffect(() => {
    getTableData();
  }, []);

  useEffect(() => {
    let updatedData = [...data];

    // Filter by name
    if (searchValue.length) {
      updatedData = updatedData.filter((item) => {
        const nameMatch = item.userDetails.name
          .toLowerCase()
          .includes(searchValue.toLowerCase());

        const orderIdMatch = item.orderID
          .toString()
          .toLowerCase()
          .includes(searchValue.toLowerCase());

        return nameMatch || orderIdMatch;
      });
    }

    // 📅 Filter by exact order date
    if (selectedDate) {
      const selectedFormatted = formatDate(selectedDate);
      console.log(selectedFormatted);
      
      updatedData = updatedData.filter((item) => {
        return formatDate(item.orderDate) === selectedFormatted;
      });

     
      
    }

    // 🚦 Filter by status
    if (selectedStatus) {
      updatedData = updatedData.filter((item) => {
        const statusVal =
          typeof item.orderStatus === "string"
            ? item.orderStatus
            : item.orderStatus?.value;
        return statusVal === selectedStatus;
      });
    }

     console.log(updatedData);

    setFilteredData(updatedData);
}, [searchValue, selectedDate, selectedStatus, data]);

  return (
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
                onChange={handleSearchChange}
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
                onChange={handleDateChange}
              />
            </div>
            <div className="flex-grow-1">
              <Select
                theme={selectThemeColors}
                className="react-select"
                classNamePrefix="select"
                placeholder="Status"
                //defaultValue={colourOptions[0]}
                //options={colourOptions}
                options={statusArr}
                isClearable={true}
                onChange={handleStatusChangeFilter}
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

export default index;
