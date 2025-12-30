import React, { Fragment, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Badge,
  Button,
  Card,
  CardBody,
  Col,
  Form,
  Input,
  InputGroup,
  InputGroupText,
  Label,
  Row,
} from "reactstrap";

//** File Uploader */
import FileUploader from "../../components/product-list/FileUploader";
import { format } from "date-fns";
import useJwt from "@src/auth/jwt/useJwt";
import toast from "react-hot-toast";
import { useLocation, Navigate, useNavigate } from "react-router-dom";

import ModalForm from "../../components/vendor-table/ModalForm";

import Select, { components } from "react-select";

// ** Reactstrap Imports
import { selectThemeColors } from "@utils";
import { Plus, Check, X } from "react-feather";
import classNames from "classnames";
import { Table } from "reactstrap";
// ** Custom Options Component
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
const MySwal = withReactContent(Swal);

const purchaseData = {
  productType: "",
  productImage: "",
  productSubType: "",
  productName: "",
  productMeasurementUnit: "",
  productPackaging: "",
  productMRP: "",
  batchNo: "",
  expiry_days: "",
  ExpiryDate: "",
  purchaseDate: "",
  vendorID: "",
  marathi_name: "",
  outletPercentage: "",
  description: "",
  vendors: [],
  is_pnr: false,
  is_offer: false,
  discountType: 0,
  discountValue:0,
  offerEndDate: "",
  offerEndTime: "",
};

const factoryData = {
  productImage: "",
  productType: "",
  productSubType: "",
  productCategory: "",
  productName: "",
  productTax: "",
  productMRP: "",
  outletValue: "",
  productSellingPrice: "",
  gstValue: "",
  sgstValue: "",
  cgstValue: "",
  basicPrice: "",
  batchNo: "",
  productMeasurementUnit: "",
  expiry_days: "",
  ExpiryDate: "",
  outletPercentage: "",
  vendorID: "",
  marathi_name: "",
  description: "",
  mrpTax: "",
  vendors: [],
  is_pnr: false,
  
  is_offer: false,
  discountType: 0,
  discountValue:0,
  offerEndDate: "",
  offerEndTime: "",
};

const measurementUnits = [
  { value: "KG", label: "Kilogram (kg)" },
  { value: "G", label: "Gram (g)" },
  { value: "L", label: "Liter (l)" },
  { value: "ML", label: "Mililiter (ml)" },
  { value: "PC", label: "Piece (PCs)" },
];

const AddProduct = (props) => {
  //** State */
  const [categoryList, setCategoryList] = useState([]);
  const [packagingList, setPackagingList] = useState([]);
  const [measurementUnit, setMeasurementUnitList] = useState([]);
  const [taxList, setTaxList] = useState([]);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [supplyTypeList, setSupplyTypeList] = useState([]);
  const [accountTypeList, setAccountTypeList] = useState([]);
  const [sendingLoader, setSendingLoader] = useState(false);
  const [rows, setRows] = useState([{ weight: "", mrp: "" }]);
  const [variations, setVariations] = useState([]);
  const [options, setOptions] = useState([
    {
      value: "add-new",
      label: "Add New Vendor",
      type: "button",
      color: "flat-success",
    },
  ]);
  const addRow = () => {
    setRows([...rows, { weight: "", unit: "", mrp: "" }]);
  };
  const removeRow = (index) => {
    //setRows(rows.filter((_, i) => i !== index));
    try {
      // Check if the row being removed has an ID
      const variationToRemove = rows[index];

      if (variationToRemove?.id) {
        MySwal.fire({
          title: "Are you sure?",
          text: "You won't be able to delete this!",
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Yes, delete it!",
          customClass: {
            confirmButton: "btn btn-primary",
            cancelButton: "btn btn-danger ms-1",
          },
          buttonsStyling: false,
        }).then(function (result) {
          console.log(result);
          if (result.value) {
            useJwt
              .deleteProductVariants(variationToRemove.id)
              .then((res) => {
                if (res) {
                  MySwal.fire({
                    icon: "success",
                    title: "Deleted!",
                    text: "Your record has been deleted.",
                    customClass: {
                      confirmButton: "btn btn-success",
                    },
                  });
                }
              })
              .catch((err) => {
                console.log(err?.response);
              });
          } else if (result.dismiss === MySwal.DismissReason.cancel) {
            MySwal.fire({
              title: "Cancelled",
              text: "Your record is safe :)",
              icon: "error",
              customClass: {
                confirmButton: "btn btn-success",
              },
            });
            location.reload();
          }
        });
        // Call the API to remove the variation
        /* useJwt.deleteProductVariants(variationToRemove.id);
        toast.success("Variation removed successfully"); */
      }

      // Update the state by removing the specific index
      const updatedRows = rows.filter((_, i) => i !== index);
      setRows(updatedRows);
    } catch (e) {
      console.error("Error removing variation:", e);
      toast.error("Failed to remove variation");
    }
  };
  const CustomLabel = ({ htmlFor }) => {
    return (
      <Label className="form-check-label" htmlFor={htmlFor}>
        <span className="switch-icon-left">
          <Check size={14} />
        </span>
        <span className="switch-icon-right">
          <X size={14} />
        </span>
      </Label>
    );
  };
  const navigate = useNavigate();
  //** Form Hook */
  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors },
    clearErrors,
  } = useForm({
    defaultValues: { productImage: null, purchaseDate: null },
  });

  const roundUp = (num, decimalPlaces) => {
    const factor = Math.pow(10, decimalPlaces);
    return (Math.ceil(num * factor) / factor).toFixed(decimalPlaces);
  };

  const toggle = () => setOpen(!open);

  const OptionComponent = ({ data, ...props }) => {
    if (data.type === "button") {
      return (
        <Button
          className="text-start rounded-0 px-50"
          color={data.color}
          block
          onClick={() => setOpen(true)}
        >
          <Plus className="font-medium-1 me-50" />
          <span className="align-middle">{data.label}</span>
        </Button>
      );
    } else {
      return <components.Option {...props}> {data.label} </components.Option>;
    }
  };

  // ** Invoice To OnChange
  const { state } = useLocation();

  const onSubmit = async (data) => {
    //let vendorID = data?.vendorID?.id ? data.vendorID.id : "";
    let vendorID = data?.vendorID;
    console.log(data);
    console.log(data.vendorID);

    const {
      variationWeight,
      variationUnit,
      variationMRP,
      variationId,
      ...rest
    } = data;
    /* if (data.productType == 1) {
      data.outletValue =
        Math.round((data.productMRPRuf / 100) * data.outletPercentage * 10) /
        10;
      data.mrpTax =
        Math.round(
          ((data.productMRPRuf - data.outletValue) / 100) * data.taxValue * 10
        ) / 10;
    } else {
    } */

    setSendingLoader(true);
    if (data.productType == "1" && !data.productImage) {
      /* setError("productImage", {
        type: "custom",
        message: "Please Upload Product Image *",
      });
      return; */
    }
    const updatedData = {};

    if (data.productType == "2") {
      Object.keys(purchaseData).map((key) => {
        if (key === "vendors" && Array.isArray(data[key])) {
          updatedData[key] = data[key].map((vendor) => vendor.id);
        } else {
          updatedData[key] = data[key]?.["value"]
            ? data[key]?.["value"]
            : data[key];
        }
      });
    } else {
      Object.keys(factoryData).map((key) => {
        updatedData[key] = data[key]?.["value"]
          ? data[key]?.["value"]
          : data[key];
      });
    }

    if (data.id) {
      updatedData.id = data.id;
    }
    console.log(updatedData);

    const formData = new FormData();

    Object.keys(updatedData).map((key) => {
      if (key == "gstImage" || key == "foodLicenseImage")
        formData.append(key, updatedData[key][0]);
      else if (typeof updatedData[key] == "string" && key == "productImage")
        formData.delete("productImage");
      else if (key == "vendors" && Array.isArray(updatedData[key]))
        updatedData[key].forEach((vendorId) => {
          formData.append("vendors", vendorId);
        });
      else if (updatedData[key]) formData.append(key, updatedData[key]);
    });

    let productID;
    let createdData = {};
    for (var pair of formData.entries()) {
      console.log(pair[0] + " - " + pair[1]);
    }

    try {
      if (updatedData.id) {
        {
          const { data } = await useJwt.updateProduct(updatedData.id, formData);
          productID = data.id;
        }
      } else {
        const { data } = await useJwt.addProduct(formData);
        productID = data.id;
        createdData = { ...data };
      }
      console.log(variationWeight);
      
      if (productID && variationWeight?.length > 0) {
        const variationArray = variationWeight.map((weight, index) => ({
          weight: weight,
          price: variationMRP[index],
          unit: variationUnit[index],
          product: productID,
          id: variationId?.[index] || null,
        }));

        const response = await Promise.all(
          variationArray.map((variation) =>
            variation.id
              ? useJwt.updateProductVariants(variation.id, variation)
              : useJwt.addProductVariants(variation)
          )
        );

        console.log(response)



        // await Promise.all(
        //   variationArray.map((variation) => {
        //     if (variation.id) {
        //      useJwt.updateProductVariants(variation.id, variation);
        //     } else {
        //       const additions = variationArray
        //         .filter((variation) => !variation.id)
        //         .map(({ id, ...rest }) => rest);

        //     useJwt.addProductVariants(additions);
        //     }
        //     console.log(ress);

        //     /* variation.id
        //       ? useJwt.updateProductVariants(variation.id, variation)
        //       : useJwt.addProductVariants(variation) */
        //   })
        // );
      }
      if (props.hide) {
        props.close(createdData);
      } else if (data.productType == "2") {
        /*  vendorID;
        await useJwt.vendorProduct({
          productID: [productID],
          vendorID: vendorID,
        }); */
      }

      setSelected(null);
      // await useJwt.addVendor(formData);
      toast.success("Product Created SuccessFully");
      reset({ ...purchaseData, ...factoryData });
      navigate("/product/list");
    } catch (e) {
      console.log(e);
      toast.error("Some thing went wrong ");
    } finally {
      setSendingLoader(false);
    }
  };

  //** create new vendor */
  const handlClose = (data) => {
    const createdVendor = {
      value: data.id,
      label: data.companyName,
      ...data,
    };
    setValue("vendorID", createdVendor);
    setOptions([createdVendor, ...options]);
    setSelected(createdVendor);
  };

  async function getSupplyType(id = "") {
    try {
      const { data } = await useJwt.getSupplyType();
      setSupplyTypeList([...data]);
      return { name: "supplyTypeList", data: supplyTypeList };
    } catch (e) {}
  }

  async function getAccountTypes() {
    try {
      const { data } = await useJwt.getAccountType();
      setAccountTypeList(data);
    } catch (e) {}
  }

  async function getCategoryList() {
    try {
      const { data } = await useJwt.getCategory();

      setCategoryList(data);
    } catch (e) {}
  }
  async function getPackagingList() {
    try {
      const { data } = await useJwt.getPackaging();

      setPackagingList(data);
    } catch (e) {
      console.log(e);
    }
  }
  async function getMeasurementUnitList() {
    try {
      const { data } = await useJwt.getMeasurementUnit();

      setMeasurementUnitList(data);
    } catch (e) {
      console.log(e);
    }
  }
  async function getTaxList() {
    try {
      const { data } = await useJwt.getTaxList();

      setTaxList(data);
    } catch (e) {
      console.log(e);
    }
  }

  async function getVendorList() {
    try {
      const { data } = await useJwt.getVendor();

      const arr = data.map((el) => ({
        value: el.uid,
        label: el.companyName,
        ...el,
      }));
      setOptions([...options, ...arr]);

      // setOptions(op)
      // setOptions
    } catch (e) {}
  }

  async function getProductVarientList(id) {
    try {
      const { data } = await useJwt.getProdcutVarients(
        `?product_id=${state?.productId}`
      );

      const arr = data.map((el) => ({
        weight: el.weight,
        price: el.price,
        unit: el.unit,
        id: el.id,
      }));
      setRows(arr);
      if (arr.length > 0) {
        setValue("isProductVariation", true); // Assuming you're using React Hook Form
      }
    } catch (e) {}
  }

  // useEffect(() => {
  //   getAccountTypes();
  //   getSupplyType();
  //   getVendorList();
  //   getPackagingList();
  //   getMeasurementUnitList();
  //   getCategoryList();
  //   getTaxList();
  // }, []);

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([
        getAccountTypes(),
        getSupplyType(),
        getVendorList(),
        getPackagingList(),
        getMeasurementUnitList(),
        getCategoryList(),
        getTaxList(),
      ]);
    };

    fetchData().then((_) => {
      if (state.productId) {
        console.log("Yes We have product Id");
        getProductVarientList(state.productId);
      } else console.log("do not have product id");
    });
  }, []);

  const handleOutletPercentAndMrp = () => {
    const outletPercentage = watch("outletPercentage");
    const mrpVal = watch("productMRP");
    const gst = watch("taxValue");

    if (mrpVal && mrpVal > 0) {
      const mrp =
        Math.round((mrpVal - (mrpVal / 100) * outletPercentage) * 10) / 10;

      //const fixedRate = Math.round((mrp - (mrp / 100) * gst) * 10) / 10;
      const fixedRate = roundUp((mrp / (gst + 100)) * 100, 2);

      setValue("productSellingPrice", mrp);
      setValue("basicPrice", fixedRate);
    }
    if (!outletPercentage) {
      setValue("productMRP", "");
    }
  };

  const handleTaxAndMrp = () => {
    const outletPercentage = watch("outletPercentage");
    const mrpVal = watch("productMRP");
    const gst = watch("taxValue");

    if (
      typeof outletPercentage !== "number" &&
      typeof mrpVal !== "number" &&
      typeof gst !== "number"
    ) {
      setValue("basicPrice", "");
    } else {
      /* const outletReduced =
        Math.round((mrpVal - (mrpVal / 100) * outletPercentage) * 10) / 10;
      const fixedRate =
        Math.round((outletReduced - (outletReduced / 100) * gst) * 10) / 10; */

      const fixedRate = roundUp(
        (watch("productSellingPrice") / (gst + 100)) * 100,
        2
      );
      setValue("basicPrice", fixedRate);
      //setValue("outletReducedInTotalMrp", mrp);
    }
  };

  // useEffect(() => {
  //   const days = parseFloat(watch("expiry_days"));
  //   if (!isNaN(days)) {
  //     const currentDate = new Date();
  //     currentDate.setDate(currentDate.getDate() + days);
  //     const formattedDate = currentDate.toISOString().substr(0, 10); // Format as yyyy-mm-dd
  //     setValue("ExpiryDate", formattedDate);
  //   }
  // }, [watch("expiry_days")]);

  useEffect(() => {
    if (state?.productId) {
      (async () => {
        try {
          const { data } = await useJwt.getProduct(`${state?.productId}/`);
          console.log(data);

          reset({ ...data, productType: data.productType });
        } catch (e) {
          console.log(`unable to fetch date to edit`, e);
        }
      })();
    }
  }, [state?.productId]);

  const handleGSTANDCGST = () => {
    /* const outletReducedInTotalMrp =
      Math.round(
        (watch("productMRPRuf") -
          (watch("productMRPRuf") / 100) * watch("outletPercentage")) *
          10
      ) / 10;
    const mrp =
      Math.floor((outletReducedInTotalMrp / 100) * watch("taxValue") * 10) / 10; */
    const mrp = roundUp(watch("productSellingPrice") - watch("basicPrice"), 2);
    setValue("gstValue", mrp);
    setValue("sgstValue", roundUp(mrp / 2, 2));
    setValue("cgstValue", roundUp(mrp / 2, 2));
    return roundUp(mrp / 2, 2);
  };

  useEffect(() => {
    if (watch("productType")) {
      if (state?.productId) {
        console.log("here");
      } else {
        const resetData = {
          productName: "",
          taxValue: "",
          SGST: "",
          CGST: "",
          productMRPRuf: "",
          outletPercentage: "",
          productMRP: "",
        };
        Object.keys(resetData).forEach((key) => setValue(key, ""));
      }
    }
  }, [watch("productType")]);

  return (
    <Card>
      <CardBody>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            {watch("productType") ? (
              <Col md="12" sm="12" className="mb-1">
                <FileUploader
                  fileSet={setValue}
                  uploadedFile={watch("productImage")}
                  error={errors?.productImage}
                  clearErrors={clearErrors}
                />
              </Col>
            ) : null}
            <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="productType">
                Product Type
              </Label>
              <Controller
                control={control}
                name="productType"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="select"
                      invalid={!!fieldState?.error}
                      id="productType"
                    >
                      <option value="">Select</option>

                      <option value="1">Finished Goods</option>
                      <option value="2">
                        Non Finished Goods (Raw Material)
                      </option>
                    </Input>
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </Col>
            {watch("productType") == "2" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productSubType">
                  Product Sub Type
                </Label>
                <Controller
                  control={control}
                  name="productSubType"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productSubType"
                      >
                        <option value="">Select</option>

                        <option value="1">Ready To Sale</option>
                        <option value="2">Raw Material</option>
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* {watch("productType") == "2" &&
            props?.showVendorList ? null : watch("productType") == "2" ? (
              <Col md="12" sm="12" className={classNames("mb-1")}>
                <Label>Select Vendor </Label>
                <Controller
                  control={control}
                  name="vendorID"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Select
                        className={classNames("react-select", {
                          "is-invalid": !!fieldState?.error,
                        })}
                        {...field}
                        classNamePrefix="select"
                        id="label"
                        isClearable
                        options={options}
                        theme={selectThemeColors}
                        components={{
                          Option: OptionComponent,
                        }}
                        onChange={(value) => {
                          field.onChange(value);
                          setSelected(value);
                        }}
                      />
                      {selected !== null ? (
                        <div className="customer-details mt-1">
                          <h5>Vendor Details</h5>
                          <p className="mb-25">
                            Name: {selected.contactPersonName}
                          </p>
                          <p className="mb-25">
                            Company Name: {selected.companyName}
                          </p>
                          <p className="mb-25">Email: {selected.email}</p>
                          <p className="mb-25">Phone: {selected.phoneNo}</p>
                        </div>
                      ) : null}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {watch("productType") == "2" &&
            props?.showVendorList ? null : watch("productType") == "2" ? (
              <Col md="12" sm="12" className={classNames("mb-1")}>
                <Label>Select Vendor </Label>
                <Controller
                  control={control}
                  name="vendors"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Select
                        className={classNames("react-select", {
                          "is-invalid": !!fieldState?.error,
                        })}
                        {...field}
                        classNamePrefix="select"
                        id="label"
                        isClearable
                        isMulti
                        options={options}
                        theme={selectThemeColors}
                        components={{
                          Option: OptionComponent,
                        }}
                        onChange={(value) => {
                          field.onChange(value);
                          setSelected(value);
                        }}
                      />
                      {selected && selected.length > 0 ? (
                        <div className="customer-details mt-1">
                          <h5>Vendor Details</h5>
                          {selected.map((vendor, index) => (
                            <div
                              key={index}
                              className="vendor-info mb-2 p-2 border rounded"
                            >
                              <p className="mb-25">
                                <strong>Name:</strong>{" "}
                                {vendor.contactPersonName}
                              </p>
                              <p className="mb-25">
                                <strong>Company Name:</strong>{" "}
                                {vendor.companyName}
                              </p>
                              <p className="mb-25">
                                <strong>Email:</strong> {vendor.email}
                              </p>
                              <p className="mb-25">
                                <strong>Phone:</strong> {vendor.phoneNo}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* {watch("productType") == "2" ? (
            
              <Col md="12" sm="12" className={classNames("mb-1")}>
                <Label>Select Vendor </Label>
                <Controller
                  control={control}
                  name="vendorID"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Select
                        className={classNames("react-select", {
                          "is-invalid": !!fieldState?.error,
                        })}
                        {...field}
                        classNamePrefix="select"
                        id="label"
                        isClearable
                        options={options}
                        theme={selectThemeColors}
                        components={{
                          Option: OptionComponent,
                        }}
                        onChange={(value) => {
                          field.onChange(value);
                          setSelected(value);
                        }}
                      />
                      {selected !== null ? (
                        <div className="customer-details mt-1">
                          <h5>Vendor Details</h5>
                          <p className="mb-25">
                            Name: {selected.contactPersonName}
                          </p>
                          <p className="mb-25">
                            Company Name: {selected.companyName}
                          </p>
                          <p className="mb-25">Email: {selected.email}</p>
                          <p className="mb-25">Phone: {selected.phoneNo}</p>
                        </div>
                      ) : null}
                    </Fragment>
                  )}
                />
              </Col> 
            ) : null} */}
            {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productCategory">
                  Product Category
                </Label>
                <Controller
                  control={control}
                  name="productCategory"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productCategory"
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          // {{debugger}}

                          if (e.target.value) {
                            const selectedCategory = categoryList.find(
                              (category) => category.id == e.target.value
                            );
                            setValue(
                              "outletPercentage",
                              selectedCategory
                                ? selectedCategory.outletPercentage
                                : 0
                            );
                            handleOutletPercentAndMrp();
                          } else {
                            // Handle case where no value is selected (optional)

                            setValue("outletPercentage", "");
                            setValue("productMRP", "");
                            setValue("basicPrice", "");
                          }
                        }}
                      >
                        <option value="">Select</option>
                        {categoryList.map((op) => (
                          <option key={op.id} value={op.id}>
                            {op.categoryTitle}
                          </option>
                        ))}
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {watch("productType") ? (
              <>
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="productName">
                    Product Name
                  </Label>
                  <Controller
                    control={control}
                    name="productName"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="productName"
                        />
                        {fieldState?.error && (
                          <small className="text-danger">
                            {fieldState?.error.message}
                          </small>
                        )}
                      </Fragment>
                    )}
                  />
                </Col>
                <Col md="6" sm="12" className="mb-1">
                  <Label className="form-label" for="marathi_name">
                    Product Marathi Name
                  </Label>
                  <Controller
                    control={control}
                    name="marathi_name"
                    rules={{ required: true }}
                    render={({ field, fieldState }) => (
                      <Fragment>
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="marathi_name"
                        />
                        {fieldState?.error && (
                          <small className="text-danger">
                            {fieldState?.error.message}
                          </small>
                        )}
                      </Fragment>
                    )}
                  />
                </Col>
              </>
            ) : null}
            {watch("productType") ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="description">
                  Product Descripation
                </Label>
                <Controller
                  control={control}
                  name="description"
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="textarea"
                        invalid={!!fieldState?.error}
                        id="description"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productTax">
                  Product Tax
                </Label>
                <Controller
                  control={control}
                  name="productTax"
                  
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productTax"
                        /* disabled={typeof watch("outletPercentage") != "number"}
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          if (e.target.value) {
                            const selectedTax = taxList.find(
                              (category) => category.id == e.target.value
                            );
                            if (selectedTax?.taxValue) {
                              setValue("taxValue", selectedTax.taxValue);
                            }
                            handleTaxAndMrp();
                          } else {
                            setValue("taxValue", "");
                            setValue("basicPrice", "");
                            setValue("productMRP", "");
                          }
                        }} 
                      >
                        <option value="">Select</option>
                        {taxList.map((op) => (
                          <option key={op.id} value={op.id}>
                            {op.taxName}
                          </option>
                        ))}
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {/* {watch("productType") ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productMeasurementUnit">
                  Product Measurment
                </Label>
                <Controller
                  control={control}
                  name="productMeasurementUnit"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productMeasurementUnit"
                      >
                        <option value="">Select</option>
                        {measurementUnit.map((op) => (
                          <option key={op.id} value={op.id}>
                            {`${op.nameOfPack} `}
                          </option>
                        ))}
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {watch("productType") == "3" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productPackaging">
                  Product Packaging
                </Label>
                <Controller
                  control={control}
                  name="productPackaging"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productPackaging"
                      >
                        <option value="">Select</option>
                        {packagingList.map((op) => (
                          <option key={op.id} value={op.id}>
                            {op.nameOfPack}
                          </option>
                        ))}
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {watch("productType") == "3" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productTax">
                  Product Tax
                </Label>
                <Controller
                  control={control}
                  name="productTax"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="select"
                        invalid={!!fieldState?.error}
                        id="productTax"
                        onChange={(e) => {
                          field.onChange(e.target.value);
                          const selectedTax = taxList.find(
                            (category) => category.id == e.target.value
                          );
                          if (selectedTax?.taxValue) {
                            setValue("taxValue", selectedTax.taxValue);
                          }
                        }}
                      >
                        <option value="">Select</option>
                        {taxList.map((op) => (
                          <option key={op.id} value={op.id}>
                            {op.taxName}
                          </option>
                        ))}
                      </Input>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {watch("productType") ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productMRP">
                  Product MRP.
                </Label>

                <Controller
                  control={control}
                  name="productMRP"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <InputGroup>
                        {/* <InputGroupText>
                          {watch("outletPercentage")
                            ? `Outlet ${watch("outletPercentage")}% -`
                            : `Outlet %`}
                        </InputGroupText> */}
                        <Input
                          {...field}
                          type="text"
                          invalid={!!fieldState?.error}
                          id="productMRP"
                          /* disabled={!watch("productTax")} */
                          /* onChange={(e) => {
                            const sanitizedValue = e.target.value.replace(
                              /[^0-9.]|(?<=\..*)\./g,
                              ""
                            );
                            field.onChange(
                              sanitizedValue
                                ? parseInt(sanitizedValue)
                                : sanitizedValue
                            );
                            if (parseInt(sanitizedValue)) {
                              const outletReducedInTotalMrp =
                                Math.round(
                                  (watch("productMRP") -
                                    (watch("productMRP") / 100) *
                                      watch("outletPercentage")) *
                                    10
                                ) / 10;

                                const outletValue = (watch("productMRP") - outletReducedInTotalMrp);
                                
                                const GstValue = roundUp((outletReducedInTotalMrp / (watch("taxValue") + 100)) * 100, 2);
                                
                                /* const mrp =
                                Math.floor(
                                  (outletReducedInTotalMrp -
                                    (outletReducedInTotalMrp / 100) *
                                      watch("taxValue")) *
                                    10
                                ) / 10;
                                
                                {console.log(mrp)} */
                          /*setValue("basicPrice", GstValue);
                              setValue("outletValue", outletValue);
                              setValue("productSellingPrice", outletReducedInTotalMrp);
                            } else {
                              setValue("basicPrice", "");
                              setValue("outletValue", "");
                            }
                          }} */
                        />
                        {/*  <InputGroupText>
                          {watch("productMRP")
                            ? `Total ${
                                watch("productMRP") -
                                (watch("productMRP") / 100) *
                                  watch("outletPercentage")
                              }`
                            : `Total 0`}
                        </InputGroupText> */}
                      </InputGroup>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="outletPercentage">
                  Outlet Percentage
                </Label>
                <Controller
                  control={control}
                  name="outletPercentage"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="outletPercentage"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {watch("productType") == "3" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productMRP">
                  Product MRP.
                </Label>

                <Controller
                  control={control}
                  name="productMRP"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="productMRP"
                        onChange={(e) => {
                          const sanitizedValue = e.target.value.replace(
                            /[^0-9.]|(?<=\..*)\./g,
                            ""
                          );
                          field.onChange(
                            sanitizedValue
                              ? parseInt(sanitizedValue)
                              : sanitizedValue
                          );
                          /* if (parseInt(sanitizedValue)) {
                            const fixeRate =
                              Math.round(
                                (parseInt(sanitizedValue) / 100) *
                                  watch("taxValue") *
                                  10
                              ) / 10;
                            const gst = Math.round((fixeRate / 2) * 10) / 10;
                            setValue("SGST", gst);
                            setValue("CGST", gst);
                            setValue("productMRP", sanitizedValue - fixeRate);
                          } else {
                            setValue("productMRP", "");
                            setValue("SGST", gst);
                            setValue("CGST", gst);
                          } */
                        }}
                      />

                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            {/* {watch("productType") ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="expiry_days">
                  Expire In Days
                </Label>
                <Controller
                  control={control}
                  name="expiry_days"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="expiry_days"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {watch("productType") ? (
              <Col md={6} xs={12} className="mb-1">
                <Label className="form-label" for="isProductVariation">
                  Is Product Variation
                </Label>
                <Controller
                  control={control}
                  name="isProductVariation"
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <div className="form-switch form-check-primary">
                        <Input
                          {...field}
                          type="switch"
                          id="isProductVariation"
                          name="icon-primary"
                          defaultChecked={field.value}
                        />
                        <CustomLabel htmlFor="isProductVariation" />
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
            ) : null}
            <Col md={6} xs={12} className="mb-1">
              <Label className="form-label" for="is_pnr">
                Is PNR Product
              </Label>
              <Controller
                control={control}
                name="is_pnr"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <div className="form-switch form-check-primary">
                      <Input
                        {...field}
                        type="switch"
                        id="is_pnr"
                        name="icon-primary"
                        defaultChecked={field.value}
                      />
                      <CustomLabel htmlFor="is_pnr" />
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
            {watch("isProductVariation") ? (
              <>
                <Col md={12} xs={12} className="my-1">
                  <h6>Variation Details</h6>
                </Col>
                <Col sm="12">
                  <Button className="me-1" color="primary" onClick={addRow}>
                    Add
                  </Button>
                </Col>
                <Col md={12} xs={12} className="my-1">
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>Weight</th>
                        <th>Measurment Unit Type</th>
                        <th>MRP</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row, index) => (
                        <tr key={index}>
                          <td>
                            <Controller
                              control={control}
                              name={`variationWeight[${index}]`}
                              defaultValue={row.weight || ""}
                              rules={{ required: true }}
                              render={({ field, fieldState }) => (
                                <>
                                  <Input
                                    {...field}
                                    type="text"
                                    invalid={!!fieldState?.error}
                                    id={`variationWeight[${index}]`}
                                  />
                                  {fieldState?.error && (
                                    <small className="text-danger">
                                      {fieldState?.error.message}
                                    </small>
                                  )}
                                </>
                              )}
                            />
                          </td>
                          <td>
                            <Controller
                              control={control}
                              name={`variationUnit[${index}]`} // New field for measurement unit
                              rules={{ required: true }}
                              defaultValue={row.unit || ""}
                              render={({ field, fieldState }) => (
                                <>
                                  <Input
                                    {...field}
                                    type="select"
                                    invalid={!!fieldState?.error}
                                    id={`variationUnit[${index}]`}
                                    value={field.value || ""}
                                  >
                                    <option value="">Select Unit</option>
                                    {measurementUnits.map((unit) => (
                                      <option
                                        key={unit.value}
                                        value={unit.value}
                                      >
                                        {unit.label}
                                      </option>
                                    ))}
                                  </Input>
                                </>
                              )}
                            />
                          </td>
                          <td>
                            <Controller
                              control={control}
                              name={`variationMRP[${index}]`}
                              rules={{ required: true }}
                              defaultValue={row.price || ""}
                              render={({ field, fieldState }) => (
                                <>
                                  <Input
                                    {...field}
                                    type="text"
                                    invalid={!!fieldState?.error}
                                    id={`variationMRP[${index}]`}
                                  />
                                  {fieldState?.error && (
                                    <small className="text-danger">
                                      {fieldState?.error.message}
                                    </small>
                                  )}
                                </>
                              )}
                            />
                          </td>
                          <td>
                            {row.id && (
                              <Controller
                                control={control}
                                name={`variationId[${index}]`}
                                defaultValue={row.id}
                                render={({ field }) => (
                                  <Input
                                    {...field}
                                    type="hidden"
                                    id={`variationId[${index}]`}
                                  />
                                )}
                              />
                            )}

                            {row.id || index > 0 ? (
                              <X onClick={() => removeRow(index)} />
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Col>
              </>
            ) : null}{" "}
            {/* {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="batch_size">
                  Batch Size
                </Label>
                <Controller
                  control={control}
                  name="batch_size"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="batch_size"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {/*{watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="basicPrice">
                  Total Product MRP.
                  {watch("basicPrice") ? (
                    <Fragment>
                      <Badge color={"light-primary"} className="me-1">
                        CGST:{handleGSTANDCGST()}
                      </Badge>

                      <Badge color={"light-primary"}>
                        SGST:{handleGSTANDCGST()}
                      </Badge>
                    </Fragment>
                  ) : null}
                </Label>

                <Controller
                  control={control}
                  name="basicPrice"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <InputGroup>
                        <InputGroupText>
                          {watch("productTax")
                            ? `${
                                taxList.filter(
                                  (e) => e.id == watch("productTax")
                                )[0]?.taxName
                              }`
                            : `GST`}
                        </InputGroupText>
                        <Input
                          {...field}
                          type="text"
                          disabled={true}
                          invalid={!!fieldState?.error}
                          id="basicPrice"
                        />
                      </InputGroup>
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}*/}
            {/*{watch("productType") == "2" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productMRP">
                  Total Product MRP.
                </Label>
                {watch("productMRP") ? (
                  <Fragment>
                    <Badge color={"light-primary"} className="me-1">
                      CGST:{watch("SGST")}
                    </Badge>

                    <Badge color={"light-primary"}>SGST:{watch("CGST")}</Badge>
                  </Fragment>
                ) : null}

                <Controller
                  control={control}
                  name="productMRP"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <InputGroup>
                        <InputGroupText>
                          GST {watch("taxValue")}%
                        </InputGroupText>
                        <Input
                          {...field}
                          type="text"
                          disabled={true}
                          invalid={!!fieldState?.error}
                          id="productMRP"
                        />

                        {fieldState?.error && (
                          <small className="text-danger">
                            {fieldState?.error.message}
                          </small>
                        )}
                      </InputGroup>
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}*/}
            {/* {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="productSellingPrice">
                  Selling MRP.
                </Label>
                <Controller
                  control={control}
                  name="productSellingPrice"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="productSellingPrice"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {/*{watch("productType") == "2" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="batchNo">
                  Batch No
                </Label>
                <Controller
                  control={control}
                  name="batchNo"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="batchNo"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}*/}
            {/* {watch("productType") ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="purchaseDate">
                  Purchase Date
                </Label>
                <Controller
                  control={control}
                  name="purchaseDate"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="date"
                        invalid={!!fieldState?.error}
                        id="purchaseDate"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
             */}
            {/* {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="expiry_days">
                  Expire In Days
                </Label>
                <Controller
                  control={control}
                  name="expiry_days"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="expiry_days"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null} */}
            {watch("productType") == "1" ? (
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="ExpiryDate">
                  Expire Date
                </Label>
                <Controller
                  control={control}
                  name="ExpiryDate"
                  rules={{ required: false }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="date"
                        invalid={!!fieldState?.error}
                        id="ExpiryDate"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            ) : null}
            <Col md={6} xs={12} className="mb-1">
              <Label className="form-label" for="is_offer">
                Is Offer
              </Label>
              <Controller
                control={control}
                name="is_offer"
                render={({ field, fieldState }) => (
                  <Fragment>
                    <div className="form-switch form-check-primary">
                      <Input
                        {...field}
                        type="switch"
                        id="is_offer"
                        name="icon-primary"
                        defaultChecked={field.value}
                      />
                      <CustomLabel htmlFor="is_offer" />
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
            
            {watch("is_offer") ? (
              <>
              <Col md="6" sm="12" className="mb-1">
              <Label className="form-label" for="discountType">
                Discount Type
              </Label>
              <Controller
                control={control}
                name="discountType"
                rules={{ required: true }}
                render={({ field, fieldState }) => (
                  <Fragment>
                    <Input
                      {...field}
                      type="select"
                      invalid={!!fieldState?.error}
                      id="discountType"
                    >
                      <option value="">Select</option>

                      <option value="1">Percentage (%)</option>
                      <option value="2">Flat (₹)</option>
                    </Input>
                    {fieldState?.error && (
                      <small className="text-danger">
                        {fieldState?.error.message}
                      </small>
                    )}
                  </Fragment>
                )}
              />
            </Col>
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="discountValue">
                  Discount Value
                </Label>
                <Controller
                  control={control}
                  name="discountValue"
                  rules={{ required: true }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="text"
                        invalid={!!fieldState?.error}
                        id="discountValue"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
            
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="offerEndDate">
                  Offer End Date
                </Label>
                <Controller
                  control={control}
                  name="offerEndDate"
                  rules={{ required: false }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="date"
                        min={format(new Date(), "yyyy-MM-dd")}
                        invalid={!!fieldState?.error}
                        id="offerEndDate"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
              <Col md="6" sm="12" className="mb-1">
                <Label className="form-label" for="offerEndTime">
                  Offer End Time
                </Label>
                <Controller
                  control={control}
                  name="offerEndTime"
                  rules={{ required: false }}
                  render={({ field, fieldState }) => (
                    <Fragment>
                      <Input
                        {...field}
                        type="time"
                        invalid={!!fieldState?.error}
                        id="offerEndTime"
                      />
                      {fieldState?.error && (
                        <small className="text-danger">
                          {fieldState?.error.message}
                        </small>
                      )}
                    </Fragment>
                  )}
                />
              </Col>
                </>
            ) : null}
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
          </Row>
        </Form>
      </CardBody>
      <ModalForm
        isOpen={open}
        toggle={toggle}
        supplyTypeList={[...supplyTypeList]}
        accountTypeList={[...accountTypeList]}
        editRow={{}}
        hide={true}
        close={handlClose}
      />
    </Card>
  );
};

export default AddProduct;
