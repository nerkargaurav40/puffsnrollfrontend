import React, { useEffect, useState, Fragment } from "react";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import useJwt from "@src/auth/jwt/useJwt";
import { ChevronDown, Trash, Edit } from "react-feather";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);
import {
  Card,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Row,
  Col,
  Button,
  Spinner,
} from "reactstrap";
import AddEditUser from "./addEditUser";
const userType = [
  { value: "1", label: "Admin" },
  { value: "2", label: "Production" },
  { value: "3", label: "Account" },
  { value: "4", label: "Outlet" },
  { value: "5", label: "Employee" },
  { value: "6", label: "Delivery Person" },
  { value: "7", label: "Customer" },
];
const userTypeList = {
  1: "Admin",
  2: "Production",
  3: "Account",
  4: "Outlet",
  5: "Employee",
  6: "Delivery Person",
  7: "Customer",
};
function index() {
  const [openEditModel, setopenEditModel] = useState({
    isOPen: false,
    data: {},
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const serverSideColumns = [
    {
      sortable: true,
      name: "Name",
      minWidth: "225px",
      selector: (row) => row.first_name + " " + row.last_name,
    },
    {
      sortable: true,
      name: "Email",
      minWidth: "225px",
      selector: (row) => row.email,
    },
    {
      sortable: true,
      name: "Phone",
      minWidth: "225px",
      selector: (row) => row.mobile,
    },
    {
      sortable: true,
      name: "User Type",
      minWidth: "225px",
      selector: (row) => userTypeList[row.user_type],
    },

    {
      sortable: true,
      name: "Action",
      minWidth: "150px",
      selector: (row) => (
        <div className="d-flex gap-1">
          <Trash
            className="cursor-pointer"
            size={"14"}
            onClick={() => {
              return MySwal.fire({
                title: "Are you sure?",
                text: "You won't be able to delete this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Yes, delete it!",
                customClass: {
                  confirmButton: "btn btn-primary",
                  cancelButton: "btn btn-danger ms-1",
                },
                buttonsStyling: false,
              }).then(function (result) {
                console.log(result);
                if (result.value) {
                  if (!row.uid) return;
                  useJwt
                    .deleteUser(row.uid)
                    .then((res) => {
                      if (res) {
                        MySwal.fire({
                          icon: "success",
                          title: "Deleted!",
                          text: "Your record has been deleted.",
                          customClass: {
                            confirmButton: "btn btn-success",
                          },
                        });
                        location.reload();
                      }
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
                }
              });
            }}
          />
          <Edit
            className="cursor-pointer"
            size={"14"}
            onClick={() => {
              setopenEditModel({
                isOPen: !openEditModel.isOPen,
                data: row,
              });
            }}
            style={{ margin: "5px" }}
          />
        </div>
      ),
    },
  ];
  function handleClick(data) {
    setopenEditModel({ isOPen: true, data: data });
  }
  const toggleModal = () =>
    setopenEditModel((previouse) => ({
      ...previouse,
      isOPen: !previouse.isOPen,
    }));
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getAllUser()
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
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };
  useEffect(() => {
    getTableData();
  }, []);
  // ** Custom Pagination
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
          <CardTitle tag="h4">User management </CardTitle>
          <Row>
            <Col sm={12} md={6}>
              <Button color="primary" size="sm" onClick={() => handleClick({})}>
                Add User
              </Button>
            </Col>
          </Row>
        </CardHeader>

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
        <AddEditUser
          isOpen={openEditModel.isOPen}
          setOpen={toggleModal}
          updateData={openEditModel.data}
          userType={userType}
        />
      </Card>
    </Fragment>
  );
}

export default index;
