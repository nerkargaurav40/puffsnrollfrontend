import React, { useEffect, useState, Fragment } from "react";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import useJwt from "@src/auth/jwt/useJwt";
import { ChevronDown, Trash, Edit } from "react-feather";
import Select from "react-select";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Flatpickr from "react-flatpickr";
import "@styles/react/libs/flatpickr/flatpickr.scss";
const MySwal = withReactContent(Swal);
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

function index() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [fieldsShows, setFieldsShows] = useState(false);
  const [outletData, setOutletData] = useState([]);
  const [empData, setEmpData] = useState([]);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selectedOutlet, setSelectedOutlet] = useState(null); // Initialize state for selected outlet
  const [selectedEmp, setSelectedEmp] = useState(null); // Initialize state for selected Emp

  const formatTo12Hour = (timeString) => {
    if (!timeString) return ""; // Return empty string if timeString is null/undefined
    const [hours, minutes, seconds] = timeString.split(":");
    const isPM = +hours >= 12;
    const adjustedHours = +hours % 12 || 12; // Convert 0 to 12 for midnight
    return `${adjustedHours}:${minutes}:${seconds.split(".")[0]} ${
      isPM ? "PM" : "AM"
    }`;
  };
  const formatDate = (date) => {
    if (!date) return "";
    // Normalize to midnight local time
    const offset = date.getTimezoneOffset();
    const normalizedDate = new Date(date.getTime() - offset * 60 * 1000);
    return normalizedDate.toISOString().split("T")[0]; // Extract the YYYY-MM-DD part
  };
  const serverSideColumns = [
    {
      sortable: true,
      name: "Outlet Name",
      minWidth: "225px",
      selector: (row) => row.outlet_name?.outletName || "N/A",
      cell: (row) => (
        <span className="text-capitalize">
          {row.outlet_name?.outletName || "N/A"}
        </span>
      ),
    },
    {
      sortable: true,
      name: "Date",
      minWidth: "225px",
      selector: (row) => row?.date || "N/A",
      cell: (row) => (
        <span className="text-capitalize">{row?.date || "N/A"}</span>
      ),
    },
    {
      sortable: true,
      name: "In Time",
      minWidth: "225px",
      selector: (row) => row?.in_time || "N/A",
      cell: (row) => (
        <span className="text-capitalize">{formatTo12Hour(row?.in_time)}</span>
      ),
    },
    {
      sortable: true,
      name: "Out Time",
      minWidth: "225px",
      selector: (row) => row?.out_time || "N/A",
      cell: (row) => (
        <span className="text-capitalize">{formatTo12Hour(row?.out_time)}</span>
      ),
    },
    {
      sortable: true,
      name: "Total Hours",
      minWidth: "225px",
      selector: (row) => row?.total_hours || "N/A",
      cell: (row) => (
        <span className="text-capitalize">{row?.total_hours || "N/A"}</span>
      ),
    },
  ];
  const navigate = useNavigate();

  const handleNavigate = () => {
    const attendanceData = data;
    navigate("/emp/attendance/add", { state: attendanceData });
  };

  const handleClick = async () => {
    const outletID = selectedOutlet.value ? selectedOutlet.value : "";
    const empID = selectedEmp.value ? selectedEmp.value : "";
    const formattedFromDate = fromDate ? formatDate(fromDate) : "";
    const formattedToDate = toDate ? formatDate(toDate) : "";
    let url = "";
    if (fieldsShows) {
      url = `?outlet_id=${outletID}&emp_id=${empID}&from_date=${formattedFromDate}&to_date=${formattedToDate}`;
    } else {
      url = `?from_date=${formattedFromDate}&to_date=${formattedToDate}`;
    }
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .searchAttendanceReport(`${url}`)
      .then((res) => {
        isLoad = !isLoad;

        setData(res.data);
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
      const filteredEmpUsers = data.filter((user) => user.is_employee);

      setEmpData(filteredEmpUsers);
    } catch (e) {
      console.log(e);
    }
  };
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getAttendance()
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
  const handleEmpChange = (selectedOption) => {
    setSelectedEmp(selectedOption); // Set selected outlet
  };
  useEffect(() => {
    getTableData();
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

  return (
    <Fragment>
      <Card>
        <CardHeader className="border-bottom">
          <CardTitle tag="h4">Attendance </CardTitle>
          {fieldsShows ? null : (
            <Row>
              <Col sm={12} md={6}>
                <Button
                  color="primary"
                  size="sm"
                  onClick={() => handleNavigate()}
                >
                  Add Attendance
                </Button>
              </Col>
            </Row>
          )}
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
                <Label className="form-label" for="employee">
                  Employee
                </Label>
                <Select
                  name="employee"
                  id="employee"
                  options={empData.map((val) => {
                    return {
                      label: `${val.first_name} ${val.last_name}`,

                      value: val.id,
                    };
                  })}
                  onChange={handleEmpChange} // Update outlet selection
                  value={selectedEmp} // Set selected value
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
              columns={serverSideColumns}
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
            />
          }
        </div>
      </Card>
    </Fragment>
  );
}

export default index;
