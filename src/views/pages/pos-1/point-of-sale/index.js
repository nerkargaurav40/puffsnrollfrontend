// ** Reactstrap Imports
import { Button, Card, CardTitle, CardBody, CardText, CardSubtitle, CardLink, CardImg, Row, Col } from 'reactstrap'

// ** Images
import img1 from '@src/assets/images/slider/04.jpg'
import img2 from '@src/assets/images/slider/03.jpg'
import img3 from '@src/assets/images/slider/06.jpg'
import ProductCard from './ProductCard'
import SearchBar from './SearchBar'


/*
   
*/
const CardTitles = () => {
  return (
    <Row className='match-height'>
        <Col sm='12' md="7" lg='8'>
        <SearchBar/>
        <ProductCard/>
        </Col>
        <Col sm='12' md="5" lg='4'></Col>
        
  

   
      
    </Row>

    
  )
}

export default CardTitles
