import React, { useState } from 'react';
import { Card, CardBody, Input, Label } from 'reactstrap';

const Radio = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };

  return (
      <Card >
        <CardBody>
    <div >
        <p> Discount Type:</p> 
    <div className='d-flex gap-2 flex-wrap' >
    {/*   */}
      
      <div>
        <div className='d-flex gap-1'>
          <div>  <Input
          type="radio"
          className=""
          name="discountType"
          value="Flat"
          checked={selectedOption === 'Flat'}
          onChange={handleChange}
        />
      </div>
          <div>  <Label>Flat
          </Label></div>
        </div>
    </div>
      <div>
        <div className='d-flex gap-1'>
          <div> <Input
          type="radio"
          className=""
          name="discountType"
          value="Percentage"
          checked={selectedOption === 'Percentage'}
          onChange={handleChange}
        />
       </div>
          <div>
          <Label>
        Percentage
      </Label>
     
          </div>
        </div>
      </div>
      <div>
     <div className='d-flex gap-1'>
      <div><Input
          type="radio"
          className=""
          name="discountType"
          value="Coupon"
          checked={selectedOption === 'Coupon'}
          onChange={handleChange}
        />
        </div>
      <div>  <Label>
        Coupon
      </Label></div>
     </div>
       
      </div>
      
      

     

      

      
    </div>
    </div>
    </CardBody>
    </Card>
  );
};

export default Radio;
