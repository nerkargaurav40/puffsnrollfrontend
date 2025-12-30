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
import AddEditStock from "./addEditStock";

function index() {
  const [openEditModel, setopenEditModel] = useState({
    isOPen: false,
    data: {},
  });
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState([]);
  const [rawProductsList, setRawProductList] = useState([]);
  const serverSideColumns = [
    {
      sortable: true,
      name: "Product Name",
      minWidth: "180px",
      selector: (row) => row.product_name,
    },
    {
      sortable: true,
      name: "Varient Name",
      minWidth: "150px",
      selector: (row) => row.variant_name,
    },
    {
      sortable: true,
      name: "Stock",
      minWidth: "130px",
      selector: (row) => row.stock,
    },

    {
      sortable: true,
      name: "Expiry Date",
      minWidth: "180px",
      selector: (row) => row.ExpiryDate,
    },

    {
      sortable: true,
      name: "Billing Date",
      minWidth: "180px",
      selector: (row) => row.BillingDate,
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
                    .deleteStock(row.uid)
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
  async function getRawProductList() {
    try {
      const { data } = await useJwt.getProduct();
      //const arr = data.map((p) => ({ label: p.productName, value: p.id }));
      setRawProductList(data);
    } catch (e) {
      console.log({ e });
    }
  }
  const getTableData = async () => {
    let isLoad = true;
    setIsLoading(isLoad);
    await useJwt
      .getAllStock()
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
    if(searchValue&& searchValue.length){
      return filteredData;
    }
    return data;
  };
  const handleFilter = (e) => {
  const value = e.target.value;
  let updatedData = [];
  setSearchValue(value);

  if (value.length) {
    updatedData = data.filter((item) => {
      const productName = item.product_name?.toLowerCase() || "";
      const variantName = item.variant_name?.toLowerCase() || "";
      const batchNo = item.batchNo?.toLowerCase() || "";
      const searchVal = value.toLowerCase();

      const startsWith =
        productName.startsWith(searchVal) ||
        variantName.startsWith(searchVal) || batchNo.startsWith(searchVal);

      const includes =
        productName.includes(searchVal) ||
        variantName.includes(searchVal) || batchNo.startsWith(searchVal);

      return startsWith || includes;
    });
    setFilteredData(updatedData);
  }
};

  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };
  useEffect(() => {
    getTableData();
    getRawProductList();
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
          <CardTitle tag="h4">Stock management </CardTitle>
          <Row>
            <Col sm={12} md={6}>
              <Button color="primary" size="sm" onClick={() => handleClick({})}>
                Add Stock
              </Button>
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
              //data={dataToRender()}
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
        <AddEditStock
          isOpen={openEditModel.isOPen}
          setOpen={toggleModal}
          updateData={openEditModel.data}
          rawProductsList={rawProductsList}
        />
      </Card>
    </Fragment>
  );
}

export default index;
