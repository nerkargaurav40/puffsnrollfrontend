import React from 'react';
import { Input, Container, Row, Col, Card, CardBody } from 'reactstrap'; 

const TotalSearchBar = () => {
  return (
    <Container>
      <Card>
        <CardBody>
      <Row>
        <div >
        <div className='my-1'>
        <Col md={12} className="d-flex align-items-center">
        <div className='d-flex gap-2' style={{marginLeft:"11px"}}>
          <div>   <label for="subtotal" className="mr-2">Sub total</label>
          </div>
          <div>  <Input
            id="subtotal"
            type="number"
            placeholder="Sub total"
          />
        </div>
        </div>
        </Col></div>
        <div>
        <Col md={12} className="d-flex align-items-center">
        <div className='d-flex gap-1'>
          <div>  <label for="grandTotal" className="mr-2">Grand Total</label>
          </div>
          <div>  <Input
            id="grandTotal"
            type="number"
            placeholder="Grand Total"
          />
        </div>
        </div>
        </Col></div>
        </div>
      </Row>
      </CardBody>
      </Card>
    </Container>
  );
};

export default TotalSearchBar;
