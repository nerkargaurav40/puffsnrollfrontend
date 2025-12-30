import React, { useContext, useState } from "react";
import { AlignJustify, Box } from "react-feather";
import { Button, ButtonGroup, Card, CardBody, Col, Row } from "reactstrap";
import { POSContext } from "./index";

const SearchBar = () => {
  // ** Context
  const { handleFilter } = useContext(POSContext);

  const [showCategories, setShowCategories] = useState(false);

  const toggleCategories = () => {
    setShowCategories(!showCategories);
  };

  return (
    <div>
      <Card className="mt-1">
        <CardBody>
          <Row>
            <Col md="12" sm="12">
              <input
                type="search"
                placeholder="Search item..."
                className="form-control"
                onChange={handleFilter}
              />
            </Col>

            {/* <Col md="5" sm="12" className="d-flex align-items-end">
              <Button color="primary" block onClick={toggleCategories}>
                Show Category
              </Button>
            </Col> */}
          </Row>
        </CardBody>
      </Card>

      {/* {showCategories && (
        <div className="category-cards">
          <Row>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>test</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>demo</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>gaurav added category</h5>
                  <p>0 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>test</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>demo</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>test</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>demo</h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
            <Col md="4" sm="12">
              <Card>
                <CardBody>
                  <h5>Snacks </h5>
                  <p>1 Items</p>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </div>
      )} */}

      {/* <div className="d-flex justify-content-end">
        <ButtonGroup className="mb-1" outline>
          <Button color="primary" className="" style={{ marginRight: "5px" }}>
            <AlignJustify size={14} />
          </Button>
          <Button color="primary">
            <Box size={14} />
          </Button>
        </ButtonGroup>
      </div> */}
    </div>
  );
};

export default SearchBar;

// import React, { Fragment, useState } from 'react'
// import { AlignJustify, Box } from 'react-feather'
// import { Button, ButtonDropdown, ButtonGroup, Card, CardBody, Col, DropdownItem, DropdownMenu, DropdownToggle, Input, InputGroup, Row } from 'reactstrap'

// const SearchBar = () => {

//   return (

//   <div >
//     <Card className='mt-1'>
//       <CardBody>
//   <Row >

//     <Col md="7" sm="12" >
//       <Input  type="search" placeholder="Search item..." />
//     </Col>

//     <Col md="5" sm="12" className="d-flex align-items-end ">
//     <Button className="btn" color={'primary'}  block>Show Category</Button>

//     </Col>
//   </Row>
//   </CardBody>
//   </Card>

// <div className='d-flex justify-content-end '>
//      <ButtonGroup className='mb-1' outline>
//            <Button color='primary' >
//            <AlignJustify size={14} />
//            </Button>
//            <Button color='primary' >
//            <Box size={14} />
//            </Button>

//          </ButtonGroup>
//     </div>
// </div>
//  )
// }

// export default SearchBar

//  <Fragment>
//    <Card>
//       <CardBody>
//       <Row>
//       <Col sm='8' md='9' lg='10'>

//       <InputGroup>
//         <Input type="search" placeholder="Search item..."/>
//           {/* <Button color='primary' outline>
//             Go
//           </Button> */}
//       </InputGroup>

//       </Col>
//       <Col sm='4' md='3' lg='2' className={'d-flex justify-content-end'}>
//       <ButtonDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
//     <DropdownToggle color='primary' caret>
//       Show Category
//     </DropdownToggle>
//     <DropdownMenu>
//       <DropdownItem href='/' tag='a'>Option 1</DropdownItem>
//       <DropdownItem href='/' tag='a' disabled>
//         Option 2
//       </DropdownItem>
//       <DropdownItem href='/' tag='a'>Option 3</DropdownItem>
//     </DropdownMenu>
//   </ButtonDropdown>
//       </Col>

//   </Row>
//       </CardBody>
//   </Card>
//   <div className='d-flex justify-content-end '>
//   <ButtonGroup className='mb-1' outline>
//         <Button color='primary' >
//         <AlignJustify size={14} />
//         </Button>
//         <Button color='primary' >
//         <Box size={14} />
//         </Button>

//       </ButtonGroup>
//   </div>
//  </Fragment>
