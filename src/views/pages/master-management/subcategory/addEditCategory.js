import { React, Fragment, useState, useEffect } from "react";
import useJwt from "@src/auth/jwt/useJwt";
import { Controller, useForm } from "react-hook-form";
import { Eye } from "react-feather";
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

const addEditCategory = (props) => {
  const { isOpen, setOpen, updateData, categoryData } = props;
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
  const onSubmit = (data) => {
    console.log(data);
    const formData = new FormData();
    Object.keys(data).map((key) => {
      if (typeof data[key] == "object" && key == "image" && data[key]?.[0])
        formData.append(key, data[key][0]);
      else if (typeof data[key] == "string" && key == "image")
        formData.delete("image");
      else if (data[key]) formData.append(key, data[key]);
    });
    console.log(formData);

    if (data.id) {
      useJwt
        .updateSubCategory(data.id, formData)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
    } else {
      useJwt
        .addSubCategory(formData)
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
    } else {
      console.log("error");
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
            <h1 className="mb-1"> Category Info</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={6} xs={12}>
                <Label className="form-label" for="category">
                  Parenrt Category Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="category"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        type="select"
                        id="category"
                        placeholder=""
                        value={field.value}
                        invalid={errors.category && true}
                      >
                        <option value="">Select Category</option>
                        {categoryData.map((item, index) => (
                          <option key={index} value={item.id}>
                            {item.categoryTitle}
                          </option>
                        ))}
                      </Input>
                    );
                  }}
                />
                {errors.categoryTitle && (
                  <FormFeedback>Please select category</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="subcategoryTitle">
                  Sub Category Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="subcategoryTitle"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="subcategoryTitle"
                        placeholder=""
                        value={field.value}
                        invalid={errors.subcategoryTitle && true}
                      />
                    );
                  }}
                />
                {errors.categoryTitle && (
                  <FormFeedback>Please enter category name</FormFeedback>
                )}
              </Col>
              <Col md={6} xs={12}>
                <Label className="form-label" for="marathi_name">
                  Sub Category Marathi Name{" "}
                  <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="marathi_name"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="marathi_name"
                        placeholder=""
                        value={field.value}
                        invalid={errors.categoryTitle && true}
                      />
                    );
                  }}
                />
                {errors.marathi_name && (
                  <FormFeedback>
                    Please enter category marathi name
                  </FormFeedback>
                )}
              </Col>
              <Col md={6} xs={12}>
                <Label
                  className="form-label d-flex justify-content-between"
                  for="image"
                >
                  <Fragment>
                    Sub Category Image <span className="text-danger">*</span>
                  </Fragment>
                </Label>

                <Controller
                  name="image"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        type="file"
                        id="image"
                        onChange={(e) => field.onChange(e.target.files)}
                        invalid={!!fieldState?.error}
                      />
                      {fieldState?.error && (
                        <FormFeedback>
                          {fieldState?.error?.message}
                        </FormFeedback>
                      )}
                    </Fragment>
                  )}
                />
                {typeof watch("image") == "string" ? (
                  <a href={`${watch("image")}`} target="_blank">
                    <Eye size={15} />
                  </a>
                ) : null}
              </Col>
              <Col md={6} xs={12}>
                <Label className="form-label" for="order">
                  Sub Category Order <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="order"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="order"
                        placeholder=""
                        value={field.value}
                        invalid={errors.order && true}
                      />
                    );
                  }}
                />
                {errors.order && (
                  <FormFeedback>Please enter category order</FormFeedback>
                )}
              </Col>
              {/* <Col md={6} xs={12} className="mb-1">
              <Label className="form-label" for="isSubCategory">
                Is Sub Category
              </Label>
              <Controller
                control={control}
                name="isSubCategory"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <div className="form-switch form-check-primary">
                      <Input
                        {...field}
                        type="switch"
                        id="isSubCategory"
                        name="icon-primary"
                        defaultChecked={field.value}
                      />
                      <CustomLabel htmlFor="isSubCategory" />
                    </div>
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </Col>
            {watch("isSubCategory") ? (
              <Col md={12} xs={12} className="my-1">
                <h6>Sub Category Details</h6>
              </Col>
            ) : null} */}

              {/* <Col md={6} xs={12}>
              <Label className="form-label" for="outletPercentage">
                Outlet Percentage <span className="text-danger">*</span>
              </Label>
              <Controller
                control={control}
                name="outletPercentage"
                rules={{
                  required: "This Field is Required",
                }}
                render={({ field }) => {
                  return (
                    <Input
                      {...field}
                      id="outletPercentage"
                      placeholder=""
                      value={field.value}
                      invalid={errors.outletPercentage && true}
                    />
                  );
                }}
              />
              {errors.outletPercentage && (
                <FormFeedback>Please enter Outlet percentage</FormFeedback>
              )}
            </Col> */}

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

export default addEditCategory;
