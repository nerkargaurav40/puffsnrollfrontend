// ** React Imports
import { useState } from "react";

// ** Table columns & Expandable Data
import { ExpandableTable, data, columns } from "../fakedb/data";

// ** Third Party Components
import ReactPaginate from "react-paginate";
import { ChevronDown, Search } from "react-feather";
import DataTable from "react-data-table-component";

// ** Third Party Components
import Flatpickr from "react-flatpickr";
import Select from "react-select";

// ** Styles
import "@styles/react/libs/tables/react-dataTable-component.scss";
import "@styles/react/libs/flatpickr/flatpickr.scss";

// ** Reactstrap Imports
import {
  Card,
  CardHeader,
  CardTitle,
  Input,
  InputGroup,
  InputGroupText,
  Row,
} from "reactstrap";

// ** Utils
import { selectThemeColors } from "@utils";

const DataTableWithButtons = () => {
  // ** State
  const [currentPage, setCurrentPage] = useState(0);

  // ** Function to handle filter
  const handlePagination = (page) => {
    setCurrentPage(page.selected);
  };

  // ** Custom Pagination
  const CustomPagination = () => (
    <ReactPaginate
      previousLabel={""}
      nextLabel={""}
      forcePage={currentPage}
      onPageChange={(page) => handlePagination(page)}
      pageCount={10}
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

  return (
    <Card>
      <CardHeader>
        <h3 tag="h4" className="fw-bolder">
          Orders
        </h3>
      </CardHeader>
      <CardHeader className="border-top border-bottom mb-1">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 w-100">
          <div className="flex-grow-1 d-flex align-items-center">
            <InputGroup className="">
              <InputGroupText>
                <Search size={14} />
              </InputGroupText>
              <Input placeholder="search..." />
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
              />
            </div>
            <div className="flex-grow-1">
              <Select
                theme={selectThemeColors}
                className="react-select"
                classNamePrefix="select"
                placeholder="Status"
                // defaultValue={colourOptions[0]}
                // options={colourOptions}
                isClearable={false}
              />
            </div>
          </div>
        </div>
      </CardHeader>

      <div className="react-dataTable">
        <DataTable
          noHeader
          pagination
          data={data}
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
};

export default DataTableWithButtons;
