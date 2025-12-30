import React, { useContext } from "react";
import { Card, CardBody } from "reactstrap";
import { POSContext } from "./index";

const CustomerDetails = () => {
  const { selectedCustomer } = useContext(POSContext);
  

  return selectedCustomer.first_name ? (
    <Card>
      <CardBody>
        <h3>
          {selectedCustomer.first_name} {selectedCustomer.last_name}
        </h3>
      </CardBody>
    </Card>
  ) : (
    <h3>Please select customer first</h3>
  );
};

export default CustomerDetails;
