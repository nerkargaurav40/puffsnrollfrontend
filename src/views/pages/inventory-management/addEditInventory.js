import { React, Fragment, useState, useEffect } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, set, useForm } from "react-hook-form";
import {
  Row,
  Col,
  Modal,
  Input,
  Label,
  Button,
  ModalBody,
  ModalHeader,
  FormFeedback,
  Form,
} from "reactstrap";
import { User, Check, X } from "react-feather";
import Select from "react-select";
import { selectThemeColors } from "@utils";


const addEditInventory = (props) => {
    
    const { isOpen, setOpen, updateData } = props;
    
    const [productList, setProductList] = useState([]);
  const [show, setShow] = useState(false);
  const {
    control,
    setError,
    clearErrors,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    watch,
    reset,
  } = useForm({});
  const CloseBtn = (
    <X className="cursor-pointer" size={15} onClick={() => setOpen(!open)} />
  );

  const handleDateExpiration = (daysNumber="")=>{
    const days = parseFloat(daysNumber);
    if (!isNaN(days)) {
      const currentDate = new Date();
      currentDate.setDate(currentDate.getDate() + days);
      const formattedDate = currentDate.toISOString().substr(0, 10); // Format as yyyy-mm-dd
      return formattedDate
    }
    return null;
  }
  
  const onSubmit = (data = {}) => {
        console.log(data);
        /* const product = data.product.id; */
        const product = data.product.id ? data.product.id : data.product_details.id;
        const expiryDate =handleDateExpiration( data.product.expiry_days);
        data = {...data,product,expiryDate}
        
       if (data.uid) {
        console.log(data);
      useJwt
        //.updateStock(data.uid, data)
        .addStock(data)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
    } else {
      console.log(data);
        useJwt
        .addStock(data)
        .then((res) => {
          if (res.status === 201) {
            location.reload();
          }
        })
        .catch((err) => {}); 
    }
  };
  const handleEditeData =  (data) => {
   const {product}=data;
   const updatedProduct = {
    ...product,
    label: data.product_details.productName,
    value: data.product_details.id
  };
   
   return {...data,product:updatedProduct }

  };
  async function getProductList() {
    try {
      const { data } = await useJwt.getProduct();

      setProductList(data.filter(pr=>pr.productType==1).map(pr=>({value:pr.id,label:pr.productName, ...pr})));
    } catch (e) {
      console.log(e);
    }
  }
  useEffect(() => {
    getProductList();
  }, []);

  useEffect(() => {
    if (Object.keys(updateData)?.length > 0 ) {
       const data=handleEditeData(updateData)
       console.log(data)
          reset({...data});
      
    }
    return () => {
      reset();
    };
  }, [updateData, isOpen, reset]);


 

  useEffect(()=>{
    console.log(watch("product"))
    // if(watch("product")){
      
    // }
  },[watch("product")])
  return (
    <Fragment>
      <Modal isOpen={isOpen} className="modal-dialog-centered modal-lg">
        <ModalHeader
          className="bg-transparent"
          toggle={() => setOpen()}
        
        ></ModalHeader>
        <ModalBody className="px-sm-5 mx-50 pb-5">
          <div className="text-center mb-2">
            <h1 className="mb-1"> Stock Info</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
            
              <Col md={6} xs={12}>
                <Label className="form-label" for="product">
                  Product Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="product"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                        <Select
                        { ...field }
                        theme={selectThemeColors}
                        className='react-select'
                        classNamePrefix='select'                        
                        options={productList}
                        isClearable={false}
                      />
                    );
                  }}
                />
                {errors.product && (
                  <FormFeedback>Please enter product name</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="productStock">
                  Stock <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="productStock"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="productStock"
                        placeholder=""
                        value={field.value}
                        invalid={errors.productStock && true}
                      />
                    );
                  }}
                />
                {errors.productStock && (
                  <FormFeedback>Please enter product stock</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="batchNo">
                  Batch No <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="batchNo"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="batchNo"
                        placeholder=""
                        value={field.value}
                        invalid={errors.batchNo && true}
                      />
                    );
                  }}
                />
                {errors.batchNo && (
                  <FormFeedback>Please enter batch no</FormFeedback>
                )}
              </Col>

              <Col xs={12} className="text-center mt-2 pt-50">
                <Button type="submit" className="me-1" color="primary">
                  Submit
                </Button>
                <Button
                  type="reset"
                  color="secondary"
                  outline
                  onClick={() => setShow(false)}
                >
                  Discard
                </Button>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </Fragment>
  )
}

export default addEditInventory