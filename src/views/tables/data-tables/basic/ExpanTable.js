// ** React Imports
import { Fragment, useState, forwardRef } from "react";
import toast from "react-hot-toast";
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
  Minus,
  Search,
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
} from "reactstrap";

import { useNavigate } from "react-router-dom";

import "@styles/react/apps/app-ecommerce.scss";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => (
  <div className="form-check">
    <Input type="checkbox" ref={ref} {...props} />
  </div>
));

import useJwt from "@src/auth/jwt/useJwt";
import InputNumber from "rc-input-number";
//import OrderPriview from "./OrderPriview";

const productType = {
  1: "Finished Goods",
  2: "Non Finished Goods",
};

const ProductsList = (props) => {
  //** props
  const { data } = props;
  //** States */
  const orderDate = data.orderDate;
  const [loader, setLoader] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(7);
  const [tableData, setTableData] = useState(data.order_details);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [orderID, setOrderID] = useState(data.uid);
  const dataToRender = () => {
    if (filteredData.length) return filteredData;
    return data.order_details;
  };

  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const handleQty = (productQty = 0, uid = null) => {
    const tableList = [...tableData];
    console.log(tableList);

    const selectProductList = { ...selectedProduct };

    const index = tableList.findIndex((product) => product.uid === uid);

    if (index !== -1) {
      tableList[index]["productQty"] = productQty;

      if (!selectProductList[uid] && productQty > 0) {
        selectProductList[uid] = tableList[index];
      } else if (selectProductList[uid] && productQty == 0) {
        delete selectProductList[uid];
      } else {
        selectProductList[uid] = tableList[index];
      }

      //selectProductList[index][uid] = tableList[index]["uid"];
      setSelectedProduct({ ...selectProductList });

      setTableData([...tableList]);
    }
  };

  const handleClick = async () => {
    const product = Object.values(selectedProduct);
    console.log(product);

    const data = {
      order_details: product.map(
        ({ product_detail, productQty, product, uid }) => ({
          productAmt: product_detail.productMRP,
          productQty: productQty,
          product,
          uid,
        })
      ),
    };

    setLoader(true);
    //await action(data);

    try {
      await useJwt.modifyOrder(orderID, data);
      toast.success("Order is Updated");
    } catch (e) {
      console.log("unable to create order", e);
      toast.error("Something went wrong");
    }

    setLoader(false);
  };

  const columns = [
    {
      name: "Product Name",
      sortable: true,
      minWidth: "200px",
      sortField: "productName",
      selector: (row) => row.product_detail.productName,
      /* cell: (row) => (
        <span className="text-capitalize">
          {row.product_detail.productName}
        </span>
      ), */
      cell: (row) => {
        // Check if productVarients exists and is greater than 0
        if (row.productVarients && row.productVarients > 0) {
          // Check if product_detail.varients exists and is an array with objects
          if (
            Array.isArray(row.product_detail.variants) &&
            row.product_detail.variants.length > 0
          ) {
            // Filter the variants based on the matching ID
            const matchingVariants = row.product_detail.variants
              .filter((variant) => variant.id === row.productVarients) // Check if varients.id matches row.productVarients
              .map(
                (variant) =>
                  `${variant.product_name} - ${variant.weight} - ${variant.unit}`
              );

            // If there are matching variants, return them
            if (matchingVariants) {
              return (
                <span className="text-capitalize">{matchingVariants}</span>
              );
            }
          }
        } else {
          return (
            <span className="text-capitalize">
              {row.product_detail.productName}
            </span>
          );
        }
        // Default to productName if no matching variants are present
      },
    },

    {
      name: "Price",
      minWidth: "150px",
      sortable: true,
      sortField: "productMRP",
      selector: (row) => row?.product_detail.productMRP,
      /* cell: (row) => (
        <span className="text-capitalize">
          {row?.product_detail.productMRP}
        </span>
      ), */
      cell: (row) => {
        if (row.productVarients && row.productVarients > 0) {
          // Check if product_detail.varients exists and is an array with objects
          if (
            Array.isArray(row.product_detail.variants) &&
            row.product_detail.variants.length > 0
          ) {
            // Filter the variants based on the matching ID
            const matchingVariants = row.product_detail.variants
              .filter((variant) => variant.id === row.productVarients) // Check if varients.id matches row.productVarients
              .map((variant) => `${variant.price}`);

            // If there are matching variants, return them
            if (matchingVariants) {
              return (
                <span className="text-capitalize">{matchingVariants}</span>
              );
            }
          }
        } else {
          return (
            <span className="text-capitalize">
              {row?.product_detail.productMRP}
            </span>
          );
        }
      },
    },
    {
      name: "QTY",
      minWidth: "138px",
      sortable: true,
      cell: (row, index) => {
        return (
          <InputNumber
            min={0}
            max={10}
            value={row.productQty}
            onChange={(count) => {
              if (formattedDate <= orderDate) {
                handleQty(count, row.uid); // Only call handleQty if condition is met
              }
            }}
            upHandler={<Plus />}
            downHandler={<Minus />}
            id="min-max-number-input"
          />
        );
      },
    },
  ];

  // ** Function to handle filter
  const handleFilter = (e) => {
    const { value } = e.target;
    setSearchValue(value);
    let updatedData = [];

    if (value.length) {
      updatedData = data.filter((item) => {
        const startsWith = item.productName
          .toLowerCase()
          .startsWith(value.toLowerCase());

        const includes = item.productName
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

  // ** Function to handle Pagination
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  const handlePerPage = (e) => {
    setRowsPerPage(parseInt(e.target.value));
  };

  // ** Custom Pagination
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
      <Card>
        {/* <CardBody>
          <Row className="mt-1">
            <Col sm="12" className="d-flex justify-content-end mb-2">
              <Button color="primary">Order Now</Button>
            </Col>
            <Col sm="12">
              <InputGroup className="input-group-merge">
                <Input
                  className="search-product"
                  placeholder="Search Product"
                  // onChange={handleFilter}
                />
                <InputGroupText>
                  <Search className="text-muted" size={14} />
                </InputGroupText>
              </InputGroup>
            </Col>
          </Row>
        </CardBody> */}
        <CardHeader className="border-bottom">
          <CardTitle tag="h4">Order</CardTitle>
        </CardHeader>
        <Row className="mx-0 mt-1 mb-50">
          {/* <Col sm="6">
            <div className="d-flex align-items-center">
              <Label for="sort-select">show</Label>
              <Input
                className="dataTable-select"
                type="select"
                id="sort-select"
                value={rowsPerPage}
                onChange={(e) => handlePerPage(e)}
              >
                <option value={7}>7</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={75}>75</option>
                <option value={100}>100</option>
              </Input>
              <Label for="sort-select">entries</Label>
            </div>
          </Col> */}
          <Col className="d-flex mt-sm-0 mt-1" sm="6">
            <Label className="me-1" for="search-input">
              Search By Name
            </Label>
            <Input
              className="dataTable-filter"
              type="text"
              bsSize="sm"
              id="search-input"
              value={searchValue}
              onChange={handleFilter}
            />
          </Col>
          <Col className="d-flex mt-sm-0 mt-1" sm="6">
            <Button color={"primary"} onClick={handleClick}>
              Update
            </Button>
          </Col>
        </Row>
        <div className="react-dataTable">
          <DataTable
            noHeader
            pagination
            columns={columns}
            paginationPerPage={rowsPerPage}
            className="react-dataTable"
            sortIcon={<ChevronDown size={10} />}
            paginationComponent={CustomPagination}
            paginationDefaultPage={currentPage + 1}
            // selectableRowsComponent={BootstrapCheckbox}
            data={dataToRender()}
            progressComponent={"loading..."}
          />
        </div>
      </Card>
    </Fragment>
  );
};

export default ProductsList;
