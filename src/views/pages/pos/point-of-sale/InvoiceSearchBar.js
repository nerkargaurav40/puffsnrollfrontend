import React, {useContext} from "react";
import { Input, Container, Row, Col, Card, CardBody } from "reactstrap";
import { POSContext } from "./index";
const TotalSearchBar = () => {
  const {setInvoiceDate, invoiceDate} = useContext(POSContext);
  const handleChange = (event) => {
		setInvoiceDate(event.target.value);
	};
 /*  const today = new Date();
  const formattedDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  console.log(formattedDate); */

  return (
    <Container>
      <Card>
        <CardBody>
          <Row>
            <div>
              <div className="my-1">
                {/* <Col md={12} className="d-flex align-items-center">
        <div className='d-flex gap-2'>
          <div>   <label for="invoiceNo" className="mr-2" style={{marginLeft:"5px"}}>Invoice No</label>
          </div>
          <div>  <Input
            id="invoice"
            type="number"
            placeholder="LT3559"
          />
        </div>
        </div>
        </Col> */}
              </div>
              <div>
                <Col md={12} className="d-flex align-items-center">
                  <div className="d-flex gap-1">
                    <div>
                      {" "}
                      <label for="invoiceDate" className="mr-2">
                        Invoice Date
                      </label>
                    </div>
                    <div>
                      {" "}
                      <Input
                        name="invoiceDate"
                        id="invoiceDate"
                        type="date"
                         value={invoiceDate ? invoiceDate.split("T")[0] : ""}
                        onChange={handleChange}
                        placeholder="14/01/2025"
                      />
                    </div>
                  </div>
                </Col>
              </div>
            </div>
          </Row>
        </CardBody>
      </Card>
    </Container>
  );
};

export default TotalSearchBar;
