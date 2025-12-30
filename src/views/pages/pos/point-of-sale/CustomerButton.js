import React, { useState, Fragment, useContext } from "react";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  Col,
} from "reactstrap";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, useForm } from "react-hook-form";
import { POSContext } from "./index";
const CustomerButton = () => {
  const { setSelectedCustomer, walkinCustomer } = useContext(POSContext);
  const [modalOpen, setModalOpen] = useState(false);
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
    setValue,
    getValues,
    setError,
  } = useForm({});
  const toggleModal = () => {
    setModalOpen(!modalOpen);
  };
  const setWalkin = () => {
    setSelectedCustomer(walkinCustomer[0]);
  };
  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      Object.keys(data).map((key) => {
        if (data[key]) formData.append(key, data[key]);
      });
      formData.append("password", "123456");

      formData.append("user_type", 7);
      const resData = await useJwt.addUser(formData);
      console.log(resData);
      if (resData && resData.data) {
        console.log(resData);

        setSelectedCustomer(resData.data);
        toggleModal();
      } else {
        console.log("hi ===> " + resData);
        alert("Error: " + resData.data);
      }
      //setSelectedCustomer(resData.data);
      //toggleModal();
    } catch (error) {
      if (error.response && error.response.data) {
        const errorData = error.response.data;

        // Check if error contains 'mobile' field
        if (errorData.mobile && Array.isArray(errorData.mobile)) {
          alert(errorData.mobile[0]); // Display first error message
        } else if (errorData.email && Array.isArray(errorData.email)) {
          alert(errorData.email[0]); // Display first error message
        } else {
          alert("An error occurred. Please check your input.");
        }
      } else {
        alert("Something went wrong. Please try again.");
      }
    }
  };
  return (
    <div className="d-flex justify-content-center gap-1">
      <button className="btn btn-primary my-1 w-50" onClick={setWalkin}>
        Walkin Customer
      </button>
      <button className="btn btn-primary my-1 w-50" onClick={toggleModal}>
        Add Customer
      </button>

      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>New Customer</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-1">
              <Label for="first_name">First Name *</Label>
              <Controller
                control={control}
                name="first_name"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="first_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="last_name">Last Name *</Label>
              <Controller
                control={control}
                name="last_name"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="last_name"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="mobile">Phone *</Label>
              <Controller
                control={control}
                name="mobile"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="mobile"
                      maxlength="10"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="email">Email *</Label>
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="text"
                      invalid={!!fieldState?.error}
                      id="email"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <div className="mb-1">
              <Label for="Address">Address</Label>
              <Controller
                control={control}
                name="Address"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="textarea"
                      invalid={!!fieldState?.error}
                      id="Address"
                    />
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </div>
            <Col sm="12">
              <div className="d-flex">
                <Button className="me-1" color="primary" type="submit">
                  Submit
                </Button>
                <Button outline color="secondary" type="reset">
                  Reset
                </Button>
              </div>
            </Col>
          </Form>
        </ModalBody>
        {/* <ModalFooter>
          <Button color="secondary" onClick={toggleModal}>
            Cancel
          </Button>
          <Button type="submit" color="primary">
            Create Customer
          </Button>
        </ModalFooter> */}
      </Modal>
    </div>
  );
};

export default CustomerButton;
