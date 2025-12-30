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
import { User, Check, X, Eye } from "react-feather";
import Select from "react-select";
import { selectThemeColors } from "@utils";

const addEditUser = (props) => {
  const { isOpen, setOpen, updateData, userType } = props;
  const [selectedUserType, setSelectedUserType] = useState(" ");
  const isSwitchChecked = ["1", "2", "3", "5", "6"].includes(selectedUserType);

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
  const onSubmit = (data = {}) => {
    const filesKeys = {
      food_license: 1,
      shopactImage: 2,
      waterConnectionImage: 3,
      bankPassbookImage: 4,
      partnershipDeed: 5,
    };
    console.log(data);

    const isEmployee = ["1", "2", "3", "5", "6"].includes(
      String(data.user_type)
    );
    data.is_employee = isEmployee;
    const formData = new FormData();

    Object.keys(data).map((key) => {
      if (typeof data[key] == "object" && filesKeys[key] && data[key]?.[0]) {
        formData.append(key, data[key][0]);
      } else if (data[key] && !filesKeys[key]) formData.append(key, data[key]);
    });

    if (data.uid) {
      useJwt
        .updateUser(data.uid, formData)
        .then((res) => {
          if (res.status === 200) {
            location.reload();
          }
        })
        .catch((err) => {});
    } else {
      useJwt
        .addUser(formData)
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
          if (data.password) {
            delete data.password;
          }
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
            <h1 className="mb-1"> User Info</h1>
          </div>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row>
              <Col md={6} xs={12}>
                <Label className="form-label" for="first_name">
                  First Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="first_name"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="first_name"
                        placeholder=""
                        value={field.value}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^a-zA-Z\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue);
                        }}
                        invalid={errors.first_name && true}
                      />
                    );
                  }}
                />
                {errors.first_name && (
                  <FormFeedback>Please enter first name</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="last_name">
                  Last Name <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="last_name"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="last_name"
                        placeholder=""
                        value={field.value}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^a-zA-Z\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue);
                        }}
                        invalid={errors.last_name && true}
                      />
                    );
                  }}
                />
                {errors.last_name && (
                  <FormFeedback>Please enter last name</FormFeedback>
                )}
              </Col>

              <Col md={6} xs={12}>
                <Label className="form-label" for="user_type">
                  User Type <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="user_type"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        onChange={(e) => {
                          field.onChange(e); // Update the field value
                          setSelectedUserType(e.target.value); // Update the state
                        }}
                      >
                        <option value=""> Select</option>
                        {userType.map((op, key) => (
                          <option key={key} value={op.value}>
                            {op.label}
                          </option>
                        ))}
                      </Input>
                    </Fragment>
                  )}
                />
                {errors.user_type && (
                  <FormFeedback>Please enter user type</FormFeedback>
                )}
              </Col>
              {watch("user_type") == "4" ? (
                <Col md={6} xs={12}>
                  <Label className="form-label" for="outletName">
                    Outlet Name <span className="text-danger">*</span>
                  </Label>
                  <Controller
                    control={control}
                    name="outletName"
                    render={({ field }) => {
                      return (
                        <Input
                          {...field}
                          id="outletName"
                          placeholder=""
                          value={field.value}
                          invalid={errors.outletName && true}
                        />
                      );
                    }}
                  />
                  {errors.outletName && (
                    <FormFeedback>Please enter Outlet name</FormFeedback>
                  )}
                </Col>
              ) : null}
              <Col md={6} xs={12}>
                <Label className="form-label" for="Address">
                  Address <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="Address"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="Address"
                        placeholder=""
                        value={field.value}
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^a-zA-Z0-9\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue);
                        }}
                        invalid={errors.Address && true}
                      />
                    );
                  }}
                />
                {errors.Address && (
                  <FormFeedback>Please enter address</FormFeedback>
                )}
              </Col>
              <Col md={6} xs={12}>
                <Label className="form-label" for="email">
                  Email <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="email"
                        placeholder=""
                        value={field.value}
                        invalid={errors.email && true}
                      />
                    );
                  }}
                />
                {errors.email && (
                  <FormFeedback>Please enter email</FormFeedback>
                )}
              </Col>
              <Col md={6} xs={12}>
                <Label className="form-label" for="password">
                  Password
                </Label>
                <Controller
                  control={control}
                  name="password"
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="password"
                        placeholder=""
                        value={field.value}
                        invalid={errors.password && true}
                      />
                    );
                  }}
                />
                {errors.password && (
                  <FormFeedback>Please enter password</FormFeedback>
                )}
              </Col>
              <Col md={6} xs={12}>
                <Label className="form-label" for="mobile">
                  Mobile <span className="text-danger">*</span>
                </Label>
                <Controller
                  control={control}
                  name="mobile"
                  rules={{
                    required: "This Field is Required",
                  }}
                  render={({ field }) => {
                    return (
                      <Input
                        {...field}
                        id="mobile"
                        placeholder=""
                        value={field.value}
                        maxLength="10"
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^0-9\s]/g,
                            ""
                          );
                          field.onChange(sanitizedValue);
                        }}
                        invalid={errors.mobile && true}
                      />
                    );
                  }}
                />
                {errors.mobile && (
                  <FormFeedback>Please enter mobile</FormFeedback>
                )}
              </Col>
              {watch("user_type") == "4" ? (
                <>
                  <Col md={6} xs={12}>
                    <Label className="form-label" for="gstno">
                      GST Number <span className="text-danger">*</span>
                    </Label>
                    <Controller
                      control={control}
                      name="gstno"
                      rules={{
                        required: "This Field is Required",
                      }}
                      render={({ field }) => {
                        return (
                          <Input
                            {...field}
                            id="gstno"
                            placeholder=""
                            maxLength="15"
                            value={field.value}
                            onChange={(e) => {
                              const sanitizedValue = e.target.value.replace(
                                /[^a-zA-Z0-9\s]/g,
                                ""
                              );
                              field.onChange(sanitizedValue);
                            }}
                            invalid={errors.gstno && true}
                          />
                        );
                      }}
                    />
                    {errors.gstno && (
                      <FormFeedback>Please enter GST No</FormFeedback>
                    )}
                  </Col>
                  <Col md={6} xs={12}>
                    <Label className="form-label" for="fssaino">
                      FSSAI Number <span className="text-danger">*</span>
                    </Label>
                    <Controller
                      control={control}
                      name="fssaino"
                      rules={{
                        required: "This Field is Required",
                      }}
                      render={({ field }) => {
                        return (
                          <Input
                            {...field}
                            id="fssaino"
                            placeholder=""
                            maxLength="15"
                            value={field.value}
                            onChange={(e) => {
                              const sanitizedValue = e.target.value.replace(
                                /[^a-zA-Z0-9\s]/g,
                                ""
                              );
                              field.onChange(sanitizedValue);
                            }}
                            invalid={errors.fssaino && true}
                          />
                        );
                      }}
                    />
                    {errors.fssaino && (
                      <FormFeedback>Please enter FSSAI No</FormFeedback>
                    )}
                  </Col>
                  <Col md={6} xs={12}>
                    <Label
                      className="form-label d-flex justify-content-between"
                      for="food_license"
                    >
                      <Fragment>
                        FSSAI No Image <span className="text-danger">*</span>
                      </Fragment>
                    </Label>
                    {typeof watch("food_license") == "string" ? (
                      <a href={`${watch("food_license")}`} target="_blank">
                        <Eye size={15} />
                      </a>
                    ) : null}
                    <Controller
                      name="food_license"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            type="file"
                            id="food_license"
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
                  </Col>
                  <Col md={6} xs={12}>
                    <Label className="form-label" for="shopactImage">
                      ShopAct Image <span className="text-danger">*</span>
                    </Label>
                    {typeof watch("shopactImage") == "string" ? (
                      <a href={`${watch("shopactImage")}`} target="_blank">
                        <Eye size={15} />
                      </a>
                    ) : null}
                    <Controller
                      name="shopactImage"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            type="file"
                            id="shopactImage"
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
                  </Col>
                  <Col md={6} xs={12}>
                    <Label className="form-label" for="waterConnectionImage">
                      Water Conection Image{" "}
                      <span className="text-danger">*</span>
                    </Label>
                    {typeof watch("waterConnectionImage") == "string" ? (
                      <a
                        href={`${watch("waterConnectionImage")}`}
                        target="_blank"
                      >
                        <Eye size={15} />
                      </a>
                    ) : null}
                    <Controller
                      name="waterConnectionImage"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            type="file"
                            id="waterConnectionImage"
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
                  </Col>
                  <Col md={6} xs={12}>
                    <Label className="form-label" for="bankPassbookImage">
                      Bank Passbook Image <span className="text-danger">*</span>
                    </Label>
                    {typeof watch("bankPassbookImage") == "string" ? (
                      <a href={`${watch("bankPassbookImage")}`} target="_blank">
                        <Eye size={15} />
                      </a>
                    ) : null}
                    <Controller
                      name="bankPassbookImage"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            type="file"
                            id="bankPassbookImage"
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
                  </Col>

                  <Col md={6} xs={12}>
                    <Label className="form-label" for="partnershipDeed">
                      Partnership Deed
                    </Label>
                    {typeof watch("partnershipDeed") == "string" ? (
                      <a href={`${watch("partnershipDeed")}`} target="_blank">
                        <Eye size={15} />
                      </a>
                    ) : null}
                    <Controller
                      name="partnershipDeed"
                      control={control}
                      render={({ field, fieldState }) => (
                        <Fragment>
                          <Input
                            type="file"
                            id="partnershipDeed"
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
                  </Col>
                </>
              ) : null}
              <Col md={6} xs={12}>
                <Label for="is_employee" className="form-check-label mb-50">
                  Is Employee
                </Label>
                <div className="form-switch form-check-warning">
                  <Input
                    type="switch"
                    id="is_employee"
                    name="is_employee"
                    checked={isSwitchChecked}
                    disabled // Switch is disabled by default
                  />
                </div>
              </Col>
              {watch("user_type") == "7" ? (
                <>
                  <Col md={6} xs={12}>
                    <Label for="cod" className="form-check-label mb-50">
                      Is COD Options Available
                    </Label>
                    <div className="form-switch form-check-warning">
                      <Controller
                        name="cod"
                        control={control}
                        defaultValue={false}
                        render={({ field }) => (
                          <Input
                            type="switch"
                            id="cod"
                            {...field}
                            checked={field.value} // Ensure the switch is controlled
                          />
                        )}
                      />
                    </div>
                  </Col>
                  <Col md={6} xs={12}>
                    <Label for="discount" className="form-check-label mb-50">
                      Is Discount 10%
                    </Label>
                    <div className="form-switch form-check-warning">
                      <Controller
                        name="discount"
                        control={control}
                        defaultValue={false}
                        render={({ field }) => (
                          <Input
                            type="switch"
                            id="discount"
                            {...field}
                            checked={field.value} // Ensure the switch is controlled
                          />
                        )}
                      />
                    </div>
                  </Col>
                </>
              ) : null}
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

export default addEditUser;
