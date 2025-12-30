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

const addEditTax = (props) => {
  const { isOpen, setOpen, updateData, measurementData } = props;
  console.log({ measurementData });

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
        .updatePackage(data.uid, data)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
    } else {
      useJwt
        .addPackage(data)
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
          toggle={() => setOpen(!isOpen)}
          close={CloseBtn}
        ></ModalHeader>
        <ModalBody className="px-sm-5 mx-50 pb-5">
          <div className="text-center mb-2">
            <h1 className="mb-1"> Packageing Info</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={6} xs={12}>
                <Label className="form-label" for="nameOfPack">
                  Name Of Package <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="nameOfPack"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="nameOfPack"
                        placeholder=""
                        value={field.value}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^a-zA-Z\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue);
                        }}
                        invalid={errors.nameOfPack && true}
                      />
                    );
                  }}
                />
                {errors.nameOfPack && (
                  <FormFeedback>Please enter name of package</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="measurementType">
                  Measurement Type <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="measurementType"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                      >
                        <option value=""> Select</option>
                        {measurementData.map((op, key) => (
                          <option key={key} value={op.id}>
                            {op.measurementUnitShortName}
                          </option>
                        ))}
                      </Input>
                    </Fragment>
                  )}
                />
                {errors.measurementType && (
                  <FormFeedback>Please enter measurement type</FormFeedback>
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
