import React from 'react'
import {
    Row,
    Col,
    Input,
    InputGroup,
    Card,
    CardBody
  } from 'reactstrap'
  
const SlipSelect = () => {
  return (
   
    <Row>
      
    
      <div className='d-flex justify-content-end '>
      <Col lg='4' md='12'>
      <Card >
      <CardBody>
      Search Slip No
        <InputGroup>    
          <Input type="select" placeholder="--Select Slip--">
            <option value="">Select Slip</option>
            <option value="1">Slip 1</option>
            <option value="2">Slip 2</option>
            <option value="3">Slip 3</option>
          </Input>
        </InputGroup>
        
    </CardBody>
    </Card>
      </Col>
      </div>
    </Row>
  )
}

export default SlipSelect
