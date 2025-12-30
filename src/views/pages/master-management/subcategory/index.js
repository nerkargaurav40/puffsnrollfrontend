import React, { useEffect, useState, Fragment } from "react";
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import useJwt from "@src/auth/jwt/useJwt";
import { ChevronDown, Trash, Edit } from "react-feather";
import AddEditCategory from "./addEditCategory";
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

function index() {
  const [openEditModel, setopenEditModel] = useState({
    isOPen: false,
    data: {},
  });
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  function handleClick(data) {
    setopenEditModel({ isOPen: true, data: data });
  }
  const toggleModal = () =>
    setopenEditModel((previouse) => ({
      ...previouse,
      isOPen: !previouse.isOPen,
    }));
  const serverSideColumns = [
    {
      sortable: true,
      name: "Sub Category Image",
      minWidth: "225px",
      selector: (row) => (
        <div className="object-fit-cover">
          <img
            src={row.image}
            style={{ maxWidth: "100px", maxHeight: "100px" }}
          ></img>
        </div>
      ),
    },
    {
      sortable: true,
      name: "Sub Category Name",
      minWidth: "225px",
      selector: (row) => row.subcategoryTitle,
    },

    {
      sortable: true,
      name: "Sub Marathi Name",
      minWidth: "225px",
      selector: (row) => row.marathi_name,
    },

    {
      sortable: true,
      name: "Category Name",
      minWidth: "225px",
      selector: (row) => row.categoryTitle,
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
                  useJwt
                    .deleteSubCategory(row.id)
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
  const getCategoryData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getCategory()
      .then((res) => {
        isLoad = !isLoad;
        setCategoryData(res.data);
      })
      .catch((err) => {
        isLoad = !isLoad;
        console.log(err.response);
      });
    setIsLoading(isLoad);
  };
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getSubCategory()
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
  useEffect(() => {
    getTableData();
    getCategoryData();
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
          <CardTitle tag="h4">Product Sub Category </CardTitle>
          <Row>
            <Col sm={12} md={6}>
              <Button color="primary" size="sm" onClick={() => handleClick({})}>
                Add Sub Category
              </Button>
            </Col>
          </Row>
        </CardHeader>

        <div className="react-dataTable">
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
        </div>
        <AddEditCategory
          isOpen={openEditModel.isOPen}
          setOpen={toggleModal}
          updateData={openEditModel.data}
          categoryData={categoryData}
        />
      </Card>
    </Fragment>
  );
}

export default index;
