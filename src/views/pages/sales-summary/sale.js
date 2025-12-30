import React, { useEffect, useState, Fragment } from "react";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import useJwt from "@src/auth/jwt/useJwt";
import { ChevronDown, Trash, Edit } from "react-feather";
import Select from "react-select";
import Flatpickr from "react-flatpickr";
import "@styles/react/libs/flatpickr/flatpickr.scss";
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Input,
  Label,
  Row,
  Col,
  Button,
  Spinner,
} from "reactstrap";
function sale() {
    const [currentPage, setCurrentPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [data, setData] = useState([]);
    const [fieldsShows, setFieldsShows] = useState(false);
    const [outletData, setOutletData] = useState([]);
    
    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);
    const [selectedOutlet, setSelectedOutlet] = useState(null); // Initialize state for selected outlet
    

    const serverSideColumns = [
        {
        sortable: true,
        name: "Outlet Name",
        minWidth: "125px",
        selector: (row) => row?.outlet || "",
        cell: (row) => (
            <span className="text-capitalize">
            {row?.outlet || ""}
            </span>
        ),
        },
        {
            sortable: false,
            name: "Date",
            minWidth: "125px",
            selector: (row) => `${row?.from_date || ""} to ${row?.to_date || ""}`,
            cell: (row) => (
                <span className="text-capitalize">
                {row?.from_date || ""} to {row?.to_date || ""}
                </span>
            ),
        },
        {
        sortable: true,
        name: "UPI Amt",
        minWidth: "110px",
        selector: (row) => row?.total_upi_payment || "0",
        cell: (row) => (
            <span className="text-capitalize">{row?.total_upi_payment}</span>
        ),
        },
        {
          sortable: true,
          name: "Cash Amt",
          minWidth: "110px",
          selector: (row) => row?.total_cash_payment || "0",
          cell: (row) => (
              <span className="text-capitalize">{row?.total_cash_payment}</span>
          ),
        },
        /* {
          sortable: true,
          name: "Total Discount",
          minWidth: "125px",
          selector: (row) => row?.total_discount || "0",
          cell: (row) => (
            <span className="text-capitalize">{row?.total_discount}</span>
          )
        }, */
        {
        sortable: true,
        name: "Total Collection",
        minWidth: "125px",
        selector: (row) => row?.total_collection || "0",
        cell: (row) => (
            <span className="text-capitalize">{row?.total_collection || "0"}</span>
        ),
        },
        /* {
        sortable: true,
        name: "Total",
        minWidth: "100px",
        selector: (row) => row?.total_amount || "0",
        cell: (row) => (
            <span className="text-capitalize">{row?.total_amount || "0"}</span>
        ),
        }, */
    ];
    
    const formatDate = (date) => {
        if (!date) return "";
        // Normalize to midnight local time
        const offset = date.getTimezoneOffset();
        const normalizedDate = new Date(date.getTime() - offset * 60 * 1000);
        return normalizedDate.toISOString().split("T")[0]; // Extract the YYYY-MM-DD part
    };
    const handleClick = async () => {
        const formattedFromDate = fromDate ? formatDate(fromDate) : "";
        const formattedToDate = toDate ? formatDate(toDate) : "";
        if (!formattedFromDate) {
          alert("Please select From Date");
          return;
        }
        if (!formattedToDate) {
          alert("Please select To Date");
          return;
        }
        let url = "";
        if (fieldsShows) {
          if (!selectedOutlet) {
            alert("Please select Outlet");
            return;
          }
          const outletID = selectedOutlet?.value || "";
          
          url = `?outlet_id=${outletID}&from_date=${formattedFromDate}&to_date=${formattedToDate}`;
        } else {
          url = `?from_date=${formattedFromDate}&to_date=${formattedToDate}`;
        }
        let isLoad = true;
        setIsLoading(isLoad);
        await useJwt
        .getOrderSummary(`${url}`)
        .then((res) => {
            isLoad = !isLoad;
            console.log(res.data);
            
            setData([res.data]);
        })
        .catch((err) => {
            isLoad = !isLoad;

            MySwal.fire({
            icon: "error",
            title: "Error!",
            text: err?.response?.data?.error,
            customClass: {
                confirmButton: "btn btn-success",
            },
            });
        });
        setIsLoading(isLoad);
    };
    const getOutletData = async () => {
        try {
        const { data } = await useJwt.getAllUser();
        const filteredUsers = data.filter((user) => user.user_type === 4);
        setOutletData(filteredUsers);
        
        } catch (e) {
        console.log(e);
        }
    };
    
    const dataToRender = () => {
        return data;
    };
    // Get today's date
    const today = new Date();
    const handleFromDateChange = (date) => {
        setFromDate(date[0]);
    };

    const handleToDateChange = (date) => {
        setToDate(date[0]);
    };
    const handleOutletChange = (selectedOption) => {
        setSelectedOutlet(selectedOption); // Set selected outlet
    };
    
    useEffect(() => {
        //getTableData();
        getOutletData();

        const userData = JSON.parse(localStorage.getItem("userData"));

        // Check user type and set fieldsShows
        if (userData && userData.user && userData.user.user_type === 1) {
        setFieldsShows(true);
        } else {
        setFieldsShows(false);
        }
    }, []);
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
            "pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 mt-1"
        }
        />
    );

    const columns = [
        {
            name: " Date",
            sortable: true,
            minWidth: "200px",
            sortField: "date",
            selector: (row) => row.from_date,
            cell: (row) => <span className="text-capitalize">{row.from_date}</span>,
        },
        {
            name: "Total Order",
            sortable: true,
            minWidth: "150px",
            sortField: "total_orders",
            selector: (row) => row.total_orders,
            cell: (row) => <span>{row.total_orders}</span>,
        },
        {
            name: "Cash Amount",
            sortable: true,
            minWidth: "150px",
            sortField: "cashAmt",
            selector: (row) => row?.total_cash_payment,
            cell: (row) => <span className="text-capitalize">{row?.total_cash_payment}</span>,
        },
        {
            name: "UPI Amount",
            sortable: true,
            minWidth: "150px",
            sortField: "upiAmt",
            selector: (row) => row?.total_upi_payment,
            cell: (row) => <span className="text-capitalize">{row?.total_upi_payment}</span>,
        },
        
    ];

     const expandDataToRender = () => {
        console.log(data);
        
        return Array.isArray(data[0].details) ? data[0].details : [];
  };

    const ExpandableTable = ({ data }) => {
        return(
            <Fragment>
                <Card>
                    <CardHeader className="border-bottom">
                        <CardTitle tag="h4">Details</CardTitle>
                    </CardHeader>
                    <div className="react-dataTable">
                        <DataTable
                            noHeader
                            pagination
                            columns={columns}
                            //paginationPerPage={rowsPerPage}
                            className="react-dataTable"
                            sortIcon={<ChevronDown size={10} />}
                            //paginationComponent={expandCustomPagination}
                            //paginationDefaultPage={currentPage + 1}
                            // selectableRowsComponent={BootstrapCheckbox}
                            data={expandDataToRender()}
                            progressComponent={"loading..."}
                        />
                    </div>
                </Card>
            </Fragment>
        )
    };

  return (
     <Fragment>
      <Card>
        <CardHeader className="border-bottom">
          <CardTitle tag="h4">Sales </CardTitle>
         
        </CardHeader>
        <CardBody>
          {fieldsShows ? (
            <Row>
              <Col md="3" sm="12" className="mb-1">
                <Label className="form-label" for="outlet">
                  Outlet
                </Label>
                <Select
                  name="outlet"
                  id="outlet"
                  options={outletData.map((val) => {
                    return {
                      label: `${val.first_name} ${val.last_name}`,

                      value: val.id,
                    };
                  })}
                  onChange={handleOutletChange} // Update outlet selection
                  value={selectedOutlet} // Set selected value
                />
              </Col>
              
              <Col md="3" sm="12" className="mb-1">
                <Label className="form-label" for="from-date">
                  From Date
                </Label>
                <Flatpickr
                  className="form-control"
                  value={fromDate}
                  onChange={handleFromDateChange}
                  options={{
                    dateFormat: "Y-m-d",
                    maxDate: toDate || today, // Set max date for "From Date"
                  }}
                  id="from-date"
                  required
                />
              </Col>
              <Col md="3" sm="12" className="mb-1">
                <Label className="form-label" for="to-picker">
                  To Date
                </Label>
                <Flatpickr
                  className="form-control"
                  value={toDate}
                  onChange={handleToDateChange}
                  options={{
                    minDate: fromDate || undefined, // Set min date for "To Date"
                    maxDate: today,
                    dateFormat: "Y-m-d",
                  }}
                  id="to-picker"
                  required
                />
              </Col>
              <Col md="3" sm="12" className="mb-1">
                <Label className="form-label"></Label>
                <Button
                  color="primary"
                  size="lg"
                  className="mt-2"
                  onClick={() => handleClick()}
                >
                  Search
                </Button>
              </Col>
            </Row>
          ) : (
            <Row>
              <Col md="4" sm="12" className="mb-1">
                <Label className="form-label" for="from-date">
                  From Date
                </Label>
                <Flatpickr
                  className="form-control"
                  value={fromDate}
                  onChange={handleFromDateChange}
                  options={{
                    dateFormat: "Y-m-d",
                    maxDate: toDate || today, // Set max date for "From Date"
                  }}
                  id="from-date"
                  required
                />
              </Col>
              <Col md="4" sm="12" className="mb-1">
                <Label className="form-label" for="to-picker">
                  To Date
                </Label>
                <Flatpickr
                  className="form-control"
                  value={toDate}
                  onChange={handleToDateChange}
                  options={{
                    minDate: fromDate || undefined, // Set min date for "To Date"
                    maxDate: today,
                    dateFormat: "Y-m-d",
                  }}
                  id="to-picker"
                  required
                />
              </Col>
              <Col md="4" sm="12" className="mb-1">
                <Label className="form-label"></Label>
                <Button
                  color="primary"
                  size="lg"
                  className="mt-2"
                  onClick={() => handleClick()}
                >
                  Search
                </Button>
              </Col>
            </Row>
          )}
        </CardBody>
        <div className="react-dataTable">
          {
            <DataTable
              noHeader
              pagination
              //expandableRows
              columns={serverSideColumns}
              //expandOnRowClicked
              paginationPerPage={10}
              className="react-dataTable"
              sortIcon={<ChevronDown size={10} />}
              paginationDefaultPage={currentPage + 1}
              paginationComponent={CustomPagination}
              data={dataToRender()}
              progressPending={isLoading} // Use the isLoading state to indicate if data is loading
              progressComponent={
                <div className="py-2 d-flex align-items-center gap-2">
                  <Spinner type="grow" color="dark" />
                  <Spinner type="grow" color="dark" />
                  <Spinner type="grow" color="dark" />
                </div>
              }
              //expandableRowsComponent={ExpandableTable}
            />
          }
        </div>
      </Card>
    </Fragment>
  )
}

export default sale