import AvatarGroup from "@components/avatar-group";
import react from "@src/assets/images/icons/react.svg";
import vuejs from "@src/assets/images/icons/vuejs.svg";
import angular from "@src/assets/images/icons/angular.svg";
import bootstrap from "@src/assets/images/icons/bootstrap.svg";
import avatar1 from "@src/assets/images/portrait/small/avatar-s-5.jpg";
import avatar2 from "@src/assets/images/portrait/small/avatar-s-6.jpg";
import avatar3 from "@src/assets/images/portrait/small/avatar-s-7.jpg";
import {
  MoreVertical,
  Edit,
  Trash,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from "react-feather";
import {
  Table,
  Badge,
  UncontrolledDropdown,
  DropdownMenu,
  DropdownItem,
  DropdownToggle,
  Pagination,
  PaginationItem,
  PaginationLink,
} from "reactstrap";
import { Fragment, useState } from "react";
import ReactPaginate from "react-paginate";

const generateRandomNumber = (min, max) => {
  return Math.floor(min + Math.random() * (max - min + 1));
};

const generateProductOrders = () => {
  const products = [
    "Product 1",
    "Product 2",
    "Product 3",
    "Product 4",
    "Product 5",
    "Product 6",
    "Product 7",
    "Product 8",
    "Product 9",
    "Product 10",
  ];

  return products.map((product) => {
    const quantity = generateRandomNumber(1, 10);
    const dispatchedQuantity = generateRandomNumber(0, quantity); // Dispatched quantity should not exceed total quantity
    const itemCost = generateRandomNumber(10, 100);
    const totalCost = quantity * itemCost;
    const status = dispatchedQuantity === quantity ? "Dispatched" : "Pending";

    return {
      productName: product,
      quantity,
      itemCost,
      totalCost,
      status,
      dispatchedQuantity,
    };
  });
};

const UserProductList = () => {
  const productOrders = generateProductOrders();
  //** States */
  const [limit, setLimit] = useState(5);

  //** pagination setupe */
  //   const paginationRender = () => {
  //     return new Array(Math.ceil(productOrders.length / limit)).fill(0);
  //   };

  //** data to render */
  //   const dataToRender = () => {
  //     return productOrders.slice(startIndex, endIndex).map((order) => (
  //       <tr key={order.productName}>
  //         <td>{order.productName}</td>
  //         <td>{order.quantity}</td>
  //         <td>{order.itemCost}</td>
  //         <td>{order.totalCost}</td>
  //         <td>{order.status}</td>
  //         <td>{order.dispatchedQuantity}</td>
  //       </tr>
  //     ));
  //   };

  const dataToRender = () => {
    return productOrders;
  };

  //   const handlPagination = (currentIndex, command = null) => {
  //     if (!command) {
  //     }

  //     setStartIndex((pre) => pre + limit);
  //     setEndIndex((pre) => pre + limit);
  //   };

  const handlePagination = (page) => {};

  //** Custome Pagination */
  const CustomPagination = () => {
    const count = Number((dataToRender().length / limit).toFixed(0));

    console.log({ count });

    return (
      <ReactPaginate
        nextLabel=""
        breakLabel="..."
        previousLabel=""
        pageCount={count || 1}
        activeClassName="active"
        breakClassName="page-item"
        pageClassName={"page-item"}
        breakLinkClassName="page-link"
        nextLinkClassName={"page-link"}
        pageLinkClassName={"page-link"}
        nextClassName={"page-item next"}
        previousLinkClassName={"page-link"}
        previousClassName={"page-item prev"}
        onPageChange={(page) => handlePagination(page)}
        forcePage={1}
        containerClassName={
          "pagination react-paginate separated-pagination pagination-sm justify-content-end pe-1 color-dark"
        }
      />
    );
  };

  return (
    <Fragment>
      <Table size="sm" responsive>
        <thead className="table-dark">
          <tr>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Item Cost</th>
            <th>Total Cost</th>
            <th>Status</th>
            {/* <th>Item Place</th> */}
          </tr>
        </thead>
        <tbody>
          {dataToRender().map((order) => (
            <tr key={order.productName}>
              <td>{order.productName}</td>
              <td>{order.quantity}</td>
              <td>{order.itemCost}</td>
              <td>{order.totalCost}</td>
              <td>{order.status}</td>
              {/* <td>{order.dispatchedQuantity}</td> */}
            </tr>
          ))}
        </tbody>
      </Table>
      <CustomPagination />
      {/* <Pagination
        className="d-flex mt-3"
        listClassName="pagination-warning"
        size={"sm"}
      >
        <PaginationItem>
          <PaginationLink href="#" first>
            <ChevronLeft size={15} />
          </PaginationLink>
        </PaginationItem>
        {paginationRender().map((_, page) => {
          console.clear();
          console.log((endIndex) / limit == page );

          console.log({page,limit,endIndex})

          console.log(
            `${endIndex} / ${limit} = ${(endIndex ) / limit} == ${
              page  
            }`
          );
          return (
            <PaginationItem
              onClick={() => handlPagination(page)}
              key={page}
              active={((endIndex) / limit)-1 == page }
            >
              <PaginationLink>{page + 1}</PaginationLink>
            </PaginationItem>
          );
        })}
        <PaginationItem>
          <PaginationLink last>
            <ChevronRight size={15} />
          </PaginationLink>
        </PaginationItem>
      </Pagination> */}
    </Fragment>
  );
};

export default UserProductList;
