import { React, Fragment, useState, useEffect } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, useForm } from "react-hook-form";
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
const options = [
  { value: "1", label: "Percentage" },
  { value: "2", label: "Flat" },
];
const addEditTax = (props) => {
  const { isOpen, setOpen, updateData } = props;
  console.log(updateData);
  const [taxType, setTaxType] = useState([]);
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
  const handleSelectChange = (data) => {
    alert(data);
    setTaxType(data.value);
  };
  const onSubmit = (data = {}) => {
       if (data.uid) {
      useJwt
        .updateTax(data.uid, data)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
    } else {
      useJwt
        .addTax(data)
        .then((res) => {
          if (res.status === 201) {
            location.reload();
          }
        })
        .catch((err) => {});
    }
  };
  const handleEditeData = async (data) => {
    try {
      return data;
    } catch (e) {
      throw e;
    }
  };

  useEffect(() => {
    if (Object.keys(updateData)?.length > 0) {
      handleEditeData(updateData)
        .then((data) => {
          reset({ ...data });
        })
        .catch((e) => {
          console.log({ e });
        });
    }
    return () => {
      reset();
    };
  }, [updateData, isOpen, reset]);
  return (
    <Fragment>
      <Modal isOpen={isOpen} className="modal-dialog-centered modal-lg">
        <ModalHeader
          className="bg-transparent"
          toggle={() => setOpen()}
          
        ></ModalHeader>
        <ModalBody className="px-sm-5 mx-50 pb-5">
          <div className="text-center mb-2">
            <h1 className="mb-1"> Tax Information</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={6} xs={12}>
                <Label className="form-label" for="taxName">
                  Tax Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="taxName"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="taxName"
                        placeholder=""
                        value={field.value}
                        // onChange={(e) => {
                        /*  const sanitizedValue = e.target.value.replace(
                            /[^a-zA-Z0-9\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue); */
                        // }}
                        invalid={errors.taxName && true}
                      />
                    );
                  }}
                />
                {errors.taxName && (
                  <FormFeedback>Please enter tax name</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="taxType">
                  Tax Type: <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="taxType"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                      >
                        <option value=""> Select</option>
                        {options.map((op, key) => (
                          <option key={key} value={op.value}>
                            {op.label}
                          </option>
                        ))}
                      </Input>
                    </Fragment>
                  )}
                />
                {errors.taxType && (
                  <FormFeedback>Please select tax type</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="taxValue">
                  Tax Value <span className="text-danger">*</span>
                </Label>
                <Controller
                  name="taxValue"
                  control={control}
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => (
                    <Input
                      {...field}
                      id="taxValue"
                      placeholder=""
                      onChange={(e) => {
                        const sanitizedValue = e.target.value.replace(
                          /[^0-9.]/g,
                          ""
                        );
                        field.onChange(sanitizedValue);
                      }}
                      invalid={errors.taxValue && true}
                    />
                  )}
                />
                {errors.taxValue && (
                  <FormFeedback>Please enter tax value</FormFeedback>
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
  );
};

export default addEditTax;
