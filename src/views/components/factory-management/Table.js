// ** React Imports
import { Fragment, useState, forwardRef, useEffect } from "react";

import useJwt from "@src/auth/jwt/useJwt";

// ** Third Party Components
import ReactPaginate from "react-paginate";
import DataTable from "react-data-table-component";
import { ChevronDown } from "react-feather";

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
//import { allData, tempData } from "./temp";

import OutletOrderTable from "./OutletOrderTable";
import toast from "react-hot-toast";

// ** Bootstrap Checkbox Component
const BootstrapCheckbox = forwardRef((props, ref) => {
  return (
    <div className="form-check">
      <Input type="checkbox" ref={ref} {...props} />
    </div>
  );
});

/**
 * 
 * total_quantities
 * 
 


 */

const columns = [
  {
    name: "Product Name",
    reorder: true,
    sortable: true,
    maxWidth: "300px",
    selector: (row) => row.product,
  },
  {
    name: "Quantity",
    reorder: true,
    sortable: true,
    minWidth: "225px",
    selector: (row) => row.total_quantity,
  },
  {
    name: "Status",
    minWidth: "150px",
    sortable: (row) => row.status.title,
    cell: (row) => {
      return (
        <Button.Ripple className="btn-sm" color={"primary"}>
          order done
        </Button.Ripple>
      );
    },
  },
];

const DataTableWithButtons = () => {
  // ** States
  const [modal, setModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [searchValue, setSearchValue] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [data, setProductList] = useState([]);
  const [kind, setKind] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [rows, setRows] = useState(data);
  const [selectedRow, setSelectedRows] = useState([]);

  const validatorForRow = (row) => {
    const flag = selectedRow.some(
      (selected) => selected.productID == row.productID
    );

    return flag;
  };

  const handleBatchChange = (variantID, value) => {
    setProductList((prevData) =>
      prevData.map((item) =>
        item.variantID === variantID ? { ...item, batchNo: value } : item
      )
    );
  };

  const columnsOutlet = [
    {
      name: "Product Name",
      reorder: true,
      sortable: true,
      maxWidth: "300px",
      selector: (row) => row.variantName,
    },
    {
      name: "Quantity",
      reorder: true,
      sortable: true,
      minWidth: "225px",
      selector: (row) => row.total_quantity,
    },
    {
      name: "Batch No",
      minWidth: "150px",
      cell: (row, index) => (
        <div>
          <Input
            type="text"
            value={row.batchNo || ""}
            disabled={!validatorForRow(row)}
            onChange={(e) => handleBatchChange(row.variantID, e.target.value)}
            /* onChange={(e) => {
              // Update the batch number for the current row
              const value = e.target.value;
              const list = [...data];
              console.log(list);
              console.log(index);

              list[index].batchNo = value;
              setProductList([...list]); // Update state with the new batchNo
            }} */
          />
        </div>
      ),
    },
    /* {
      name: "Status",
      minWidth: "150px",
      sortable: (row) => row.status.title,
      cell: (row) => {
        return (
          <Button.Ripple className="btn-sm" color={"primary"}>
            order done
          </Button.Ripple>
        );
      },
    }, */
  ];

  // ** Function to handle Modal toggle
  const handleModal = () => setModal(!modal);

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
        const startsWith = item.product
          .toLowerCase()
          .includes(value.toLowerCase());
        const includes = item.product
          .toLowerCase()
          .includes(value.toLowerCase());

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

  const handleSelectRows = ({ selectedRows }) => {
    setSelectedRows(selectedRows);
    // setProductList(selectedRows);
  };

  const handleClick = async () => {
    const productStocks = data
      .filter((row) => row.batchNo)
      .map((row) => ({
        product: row.productID,
        qty: row.total_quantity,
        variant: row.variantID,
        //productStock: row.total_quantity,
        ...row,
      }));
    console.log(data);

    try {
      console.log(productStocks);
      {{debugger}}
      await useJwt.addProductBatch(productStocks);
      toast.success("Product Batch Added");
      location.reload();
    } catch (e) {
      console.log("unable to create order", e);
      toast.error("Something went wrong");
    }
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

  // ** Converts table to CSV
  function convertArrayOfObjectsToCSV(array) {
    let result;

    const columnDelimiter = ",";
    const lineDelimiter = "\n";
    const keys = Object.keys(data[0]);

    result = "";
    result += keys.join(columnDelimiter);
    result += lineDelimiter;

    array.forEach((item) => {
      let ctr = 0;
      keys.forEach((key) => {
        if (ctr > 0) result += columnDelimiter;

        result += item[key];

        ctr++;
      });
      result += lineDelimiter;
    });

    return result;
  }

  // ** Downloads CSV
  function downloadCSV(array) {
    const link = document.createElement("a");
    let csv = convertArrayOfObjectsToCSV(array);
    if (csv === null) return;

    const filename = "export.csv";

    if (!csv.match(/^data:text\/csv/i)) {
      csv = `data:text/csv;charset=utf-8,${csv}`;
    }

    link.setAttribute("href", encodeURI(csv));
    link.setAttribute("download", filename);
    link.click();
  }

  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getGenratedOrderList();

        setTableData(data);
        const prList = data.total_quantities.filter((pr) => pr.total_quantity);
        setProductList([...prList]);
        console.log(prList);
        setKind(true);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  useEffect(() => {
    if (kind) {
      // window.print();
    }
  }, [kind]);

  return (
    <Fragment>
      <Card>
        <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
          <CardTitle tag="h4">Orders List </CardTitle>

          <Button.Ripple color="primary" onClick={() => handleClick()}>
            <span className="align-middle ms-25">Order Done</span>
          </Button.Ripple>
        </CardHeader>

        <Row className="justify-content-end mx-0">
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
            selectableRows
            columns={columnsOutlet}
            paginationPerPage={7}
            className="react-dataTable"
            sortIcon={<ChevronDown size={10} />}
            paginationComponent={CustomPagination}
            paginationDefaultPage={currentPage + 1}
            selectableRowsComponent={BootstrapCheckbox}
            onSelectedRowsChange={handleSelectRows}
            data={searchValue.length ? filteredData : data}
          />
        </div>
      </Card>
      <Card>
        <CardHeader className="flex-md-row flex-column align-md-items-center align-items-start border-bottom">
          <CardTitle tag="h4">Orders List </CardTitle>
          {/* <Button color={"danger"}>Print</Button> */}
        </CardHeader>

        <div className="react-dataTable react-dataTable-selectable-rows">
          {Object.keys(tableData)?.length && (
            <OutletOrderTable column={[]} body={[]} data={tableData} />
          )}
        </div>
      </Card>
      {/* <AddNewModal open={modal} handleModal={handleModal} /> */}
    </Fragment>
  );
};

export default DataTableWithButtons;

/*
import useJwt from "@src/auth/jwt/useJwt";
useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getGenratedOrderList();
        //setData(data);
        const extractData = data.outlet_orders.reduce((acc, details) => {
          acc.outlets.push({'outlet':details.outlet, 'qty':details.totalQty});
          
          details.orders.forEach((order, index) => {
              if (!acc.rows[index]) {
                  acc.rows[index] = [];
                  acc.qty[index] = [];
              }
              acc.rows[index].push(order);              
              acc.qty[index].push(data.total_quantities[index]);
          });
          
          return acc;
      }, { rows: [], outlets: [], qty: [] });

      const qtyObj={};
      data.total_quantities.forEach(qty=>{
        qtyObj[qty.product]=qty.total_quantity;
      })
      
      setTotalOrders({...qtyObj})
      setData(extractData);
        /* const row=data.reduce((acc,data)=>{
          acc.outlets[data.outlet]=data.outlet;
          acc.orders[data.outlet]=[...data.orders];
          return acc
          
        },{outlets:{},orders:{}});
        setData(row); 
      } catch (e) {}
    })();
  }, []);
*/
