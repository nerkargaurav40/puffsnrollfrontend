import React from 'react'
import { Card, CardBody, CardLink, CardText, Col, Row } from 'reactstrap'

import img3 from '@src/assets/images/slider/06.jpg'

const ProductCard = () => {
  return (
    <Row>
       {[1,2,3,4,5,6].map((_,idx)=><Col sm='12' md="4" lg='4'>
  <Card>
            <CardBody>
             
              <img className='img-fluid my-2' src={img3} alt='Card cap' />
              <CardText>Bear claw sesame snaps gummies chocolate.</CardText>
              <CardLink href='/' onClick={e => e.preventDefault()}>
                Card Link
              </CardLink>
              <CardLink href='/' onClick={e => e.preventDefault()}>
                Another Link
              </CardLink>
            </CardBody>
          </Card>
   </Col>)}
    </Row>
  )
}

export default ProductCard
