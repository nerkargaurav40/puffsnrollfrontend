import React, { Fragment, useState } from 'react'
import { AlignJustify, Box } from 'react-feather'
import { Button, ButtonDropdown, ButtonGroup, Card, CardBody, Col, DropdownItem, DropdownMenu, DropdownToggle, Input, InputGroup, Row } from 'reactstrap'

const SearchBar = () => {

    // ** State
    const [dropdownOpen, setDropdownOpen] = useState(false)

    // ** Dropdown toggle
    const toggleDropdown = () => {
      setDropdownOpen(!dropdownOpen)
    }

    
  return (
   <Fragment>
     <Card>
        <CardBody>
        <Row>
        <Col sm='8' md='9' lg='10'>
      
        <InputGroup>
          <Input /> 
            <Button color='primary' outline>
              Go
            </Button>
        </InputGroup>
      
        </Col>
        <Col sm='4' md='3' lg='2' className={'d-flex justify-content-end'}>
        <ButtonDropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color='primary' caret>
        Controlled
      </DropdownToggle>
      <DropdownMenu>
        <DropdownItem href='/' tag='a'>Option 1</DropdownItem>
        <DropdownItem href='/' tag='a' disabled>
          Option 2
        </DropdownItem>
        <DropdownItem href='/' tag='a'>Option 3</DropdownItem>
      </DropdownMenu>
    </ButtonDropdown>
        </Col>
      
    </Row>
        </CardBody>
    </Card>
    <div className='d-flex justify-content-end'>
    <ButtonGroup className='mb-1' outline>
          <Button color='primary' >
          <AlignJustify size={14} />
          </Button>
          <Button color='primary' >
          <Box size={14} />
          </Button>
         
        </ButtonGroup>
    </div>
   </Fragment>
   
  )
}

export default SearchBar
