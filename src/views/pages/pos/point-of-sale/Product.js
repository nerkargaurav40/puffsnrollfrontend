import React, { useContext, useEffect, useState } from "react";
import {
  Input,
  Card,
  CardBody,
  CardText,
  Row,
  Col,
  Button,
  Label,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "reactstrap";
import { Edit, Trash } from "react-feather";
import { POSContext } from "./index";
import useJwt from "@src/auth/jwt/useJwt";
const Product = () => {
  const {
    setSelectedCartItem,
    selectedCartItem,
    grandTotal,
    setGrandTotal,
    handleUpdateQty,
    setCurrentProduct,
    currentProduct,
    setModal,
    modal,
    handleDeleteClick,
    isDiscount,
    setCakeDiscountTotal,
    cakeDiscountTotal,
    setSubTotal,
    subTotal,
    order,
    setCustomerItems,
    customerItems,
  } = useContext(POSContext);
  //const [customerItems, setCustomerItems] = useState([]);
  const [discountVal, setDiscountVal] = useState("");
  /* const [modal, setModal] = useState(false); */
  let totalDiscount = 0;
  let subCal = 0;

  const [selectedOption, setSelectedOption] = useState(false);

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const toggleModal = () => setModal(!modal);
  const handleEditClick = (product) => {
    setCurrentProduct(product);
    toggleModal();
  };

  const handleIncrement = () => {
    setCurrentProduct({
      ...currentProduct,
      quantity: currentProduct.quantity + 1,
      price:
        currentProduct.price + currentProduct.price / currentProduct.quantity, // Adjust price based on quantity
    });
  };

  const handleDiscountChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setDiscountVal(value);

    // Recalculate grand total
    if (value >= 0 && value <= 100) {
      const discountedAmount = (subTotal * value) / 100;
      console.log(discountedAmount);

      setCakeDiscountTotal(discountedAmount);
      setGrandTotal(subTotal - discountedAmount);
    }
  };

  const handleComplementary = async (item, checked) => {
    try {
      const payload = {
        is_complementary: checked,
      };

      const response = await useJwt.updateCartItems(item.id, payload);

      // Refetch entire cart to ensure consistency
      /* const cartId = Array.isArray(selectedCartItem)
			? selectedCartItem[0]?.cart
			: selectedCartItem.cart; */
      const cartId = order?.cart
        ? order.cart
        : Array.isArray(selectedCartItem)
        ? selectedCartItem[0]?.cart
        : selectedCartItem?.cart;

      const resdata = await useJwt.getCustomerItem(cartId);

      setCustomerItems(resdata.data);
      // setSelectedCartItem(resdata.data); // full object, not just items
      setGrandTotal(resdata.data.item_total);
      setSubTotal(resdata.data.item_total);

      if (Array.isArray(resdata.data.items)) {
        let totalDiscount = 0;
        let subCal = 0;
        resdata.data.items.forEach((item) => {
          totalDiscount += parseFloat(item.cal_discount) || 0;
          subCal += parseFloat(item.item_total) || 0;
        });
        setCakeDiscountTotal(totalDiscount);
        // setSubTotal(subCal);
      }
      // Optional: Refresh cart or show success toast if needed
    } catch (error) {
      console.error("Error updating complementary status", error);
    }
  };

  const allowedCategories = ["cakes", "pastry", "bakery"];

  const handleDecrement = () => {
    if (currentProduct.quantity > 1) {
      setCurrentProduct({
        ...currentProduct,
        quantity: currentProduct.quantity - 1,
        price:
          currentProduct.price -
          currentProduct.price / (currentProduct.quantity + 1), // Adjust price based on quantity
      });
    }
  };
  useEffect(() => {
    if (selectedCartItem && Object.keys(selectedCartItem).length !== 0) {
      (async () => {
        try {
          const cartId = order?.cart
            ? order.cart
            : Array.isArray(selectedCartItem)
            ? selectedCartItem[0]?.cart
            : selectedCartItem?.cart;
          /* const cartId = Array.isArray(selectedCartItem)
					? selectedCartItem[0]?.cart
					: selectedCartItem.cart; */

          const resdata = await useJwt.getCustomerItem(cartId);

          setCustomerItems(resdata.data);
          setGrandTotal(resdata.data.item_total);

          if (Array.isArray(resdata.data.items)) {
            resdata.data.items.forEach((item) => {
              totalDiscount += parseFloat(item.cal_discount) || 0;
              subCal += parseFloat(item.item_total) || 0;
            });
          }
          setCakeDiscountTotal(totalDiscount);
          setSubTotal(subCal);
        } catch (e) {
          console.log("Error fetching customer items:", e);
        }
      })();
    } else {
      //console.log("No selected cart item, skipping API call.");
    }
  }, [selectedCartItem]);

  useEffect(() => {
    //console.log("subtotal",subTotal)
    //console.log("subtotal",selectedCartItem)
  }, [subTotal]);

  /* const handleDiscountChnge = (index, type, value) => {
		setCustomerItems((prev) => {
			
			const updated = { ...prev }; // copy object
			const itemsCopy = [...updated.items]; // copy items array
			const item = { ...itemsCopy[index] };

			item.discount_type = type;
			item.discountType = type || item.discount_type || "percentage";
			item.discountValue = value !== undefined ? value : item.discountValue || 0;
			item.discount_value = item.discountValue;
			item.discntType = type || item.discount_type || "percentage";
			let finalAmount = parseFloat(item.item_total);
			if (item.discount_type === "percentage") {
			finalAmount = finalAmount - (finalAmount * (item.discountValue || 0)) / 100;
			} else if (item.discount_type === "flat") {
			finalAmount = finalAmount - (item.discountValue || 0);
			}
			item.isdiscount = true;
			
			item.updatedFinal = finalAmount > 0 ? finalAmount.toFixed(2) : 0;
			item.final_amt = item.updatedFinal;
			itemsCopy[index] = item;
			updated.items = itemsCopy; // put back updated array
			return updated;
		});
	}; */
  const handleDiscountChnge = (index, type, value) => {
    setCustomerItems((prev) => {
      if (!prev?.items) return prev; // safeguard
		
      const updated = { ...prev };
      const itemsCopy = [...updated.items];
      const item = { ...itemsCopy[index] };
      
      // 🔹 Always keep consistent property names
      const discountType = type || item.discount_type || "percentage";
      const discountValue =
        value !== undefined ? value : item.discount_value || 0;

      item.discount_type = discountType;
      item.discount_value = discountValue;
      item.is_discount = true;
	 item.is_discount_chng = true;
      // 🔹 Calculate discounted amount
      let basePrice = parseFloat(item.item_total) || 0;
      let discountAmount = 0;

      if (discountType === "percentage") {
        discountAmount = (basePrice * discountValue) / 100;
      } else if (discountType === "flat") {
        discountAmount = discountValue;
      }

      const finalAmount = Math.max(basePrice - discountAmount, 0);

      item.cal_discount = discountAmount.toFixed(2);
      item.final_amt = finalAmount.toFixed(2);
      item.updatedFinal = finalAmount.toFixed(2);

      itemsCopy[index] = item;
      updated.items = itemsCopy;

      // 🔹 Update subtotals automatically
      let newSubTotal = 0;
      let newDiscountTotal = 0;
      itemsCopy.forEach((it) => {
        newSubTotal += parseFloat(it.item_total) || 0;
        newDiscountTotal += parseFloat(it.cal_discount) || 0;
      });

      setSubTotal(newSubTotal.toFixed(2));
	  
      //setCakeDiscountTotal(newDiscountTotal.toFixed(2));
      setGrandTotal((newSubTotal - newDiscountTotal).toFixed(2));

      return updated;
    });
  };

  function calculateFinalAmount(item) {
	console.log(item);
	
    let basePrice = parseFloat(item.item_total) || 0;
    let discount = 0;
    let discountApplied = false;
    let discountType = null;
    let discountValue = 0;

    const now = new Date();
    let offerValid = false;

    if (item.is_offer && item.offer_end_date && item.offer_end_time) {
      const offerEnd = new Date(
        `${item.offer_end_date}T${item.offer_end_time}`
      );
      offerValid = now <= offerEnd;
    }

    // Case 1: User can apply discount manually
    /* if (!item.isdiscount && !item.is_offer) {
			discountApplied = false;
		} */
    if (item.discountValue && !item.is_offer) {
      discountApplied = true;
      discountType = item.discount_type;
      discountValue = parseFloat(item.discountValue) || 0;

      if (discountType === "percentage") {
        discount = (basePrice * discountValue) / 100;
        discountType = 1;
      } else if (discountType === "flat") {
        discount = discountValue;
        discountType = 2;
      }
    }
    // Case 2: Existing discount applied
    else if (item.is_discount) {
      discountApplied = true;
      discountType = item.discount_type;
      discountValue = parseFloat(item.discount_val) || 0;
      discount = parseFloat(item.cal_discount) || 0; // already applied, amount handled separately
    }
    // Case 3: Product offer active
    else if (!item.is_discount && item.is_offer && offerValid) {
      discountApplied = true;
      discountType = item.discount_type;
      discountValue = parseFloat(item.discount_value) || 0;

      if (item.discount_type === 1) {
        // percentage
        discount = (basePrice * discountValue) / 100;
      } else if (item.discount_type === 2) {
        // flat
        discount = discountValue;
      }
    }

    let finalAmount = Math.max(basePrice - discount, 0);
    finalAmount = finalAmount > 0 ? finalAmount.toFixed(2) : 0;
    item.cal_discount = discount.toFixed(2);
    return {
      finalAmount,
      discountApplied,
      discountType,
      discountValue,
      calculatedDiscount: discount.toFixed(2),
    };
  }

  return (
    <div>
      <Row>
        <div className="mt-1">
          <Col md="12">
            {customerItems?.items && customerItems.items.length > 0 ? (
              <Card>
                <CardBody>
                  <CardText>
                    {/* {customerItems.items.map((item,index) =>{ 
											const discountVal = item.isdiscount ? item.quantity * parseFloat(item.cal_discount): 0;
											const itemTotal = item.isdiscount ? item.final_amt:item.item_total;
											return (
											
												<div key={index} className="d-flex justify-content-between align-items-center mb-2">
													<div>
														<p className="mb-0" style={{ fontWeight: 'bold' }}>
															{item.variant
																? `${item.variant_name} X ${item.quantity}`
																: `${item.product_name} - ${item.fallback_price} X ${item.quantity}`}{" "}
															
															{item.isdiscount && (
																<p>
																	{" "}
																	<s>₹{item.item_total}</s> ₹ {discountVal} <span style={{ color: 'red' }}>- {item.discount_val}% </span>
																</p>
															)}
														</p>
														{item.is_complementary ? (
														<p>₹0</p>
														) : (
														<p>₹{itemTotal}</p>
														)}
														
														<Label check className="d-flex align-items-center">
															<Input
																type="checkbox"
																checked={item.is_complementary}
																onChange={(e) => handleComplementary(item, e.target.checked)}
															/>
															<span className="ms-1">Mark as Complementary</span>
														</Label>
													</div>
													<div>
														<Edit size={15} onClick={() => handleEditClick(item)} className="me-1 cursor-pointer" />
														<Trash size={15} onClick={() => handleDeleteClick(item)} className="cursor-pointer" />
													</div>
												</div>
											)
											}
										)} */}
                    {customerItems.items.map((item, index) => {
                      const finalAmount = calculateFinalAmount(item);
					  console.log(finalAmount);
					  
                      let canApplyDiscount = false;
                      console.log(item);

                      if (item.isdiscount || item.is_offer) {
                        canApplyDiscount = false;
                      } else {
                        const allowedCategories = ["cakes", "pastry", "bakery"];
                        canApplyDiscount = allowedCategories.includes(
                          item.category_title?.toLowerCase()
                        );
                      }

                      //const canApplyDiscount = !item.isdiscount && !item.is_offer; // show textbox
                      //const canApplyDiscount = !item.isdiscount && !item.is_offer && allowedCategories.includes(item.category_title?.toLowerCase());
                      //console.log(finalAmount);
                      console.log(canApplyDiscount);
                      const itemTotal = finalAmount.discountApplied
                        ? finalAmount.finalAmount
                        : item.is_discount
                        ? item.final_amt
                        : item.item_total;
						let discountVal = 0;
					   if(item.is_discount_chng){
						discountVal = parseFloat(item.cal_discount);
					   }else{
							discountVal = item.is_discount
							? item.quantity * parseFloat(item.cal_discount)
							: 0;
					   }
                      

                      return (
                        <>
                          <div
                            key={index}
                            className="d-flex justify-content-between align-items-center mb-2"
                          >
                            <div>
                              <p
                                className="mb-0"
                                style={{ fontWeight: "bold" }}
                              >
                                {item.variant
                                  ? `${item.variant_name} X ${item.quantity}`
                                  : `${item.product_name} - ${item.fallback_price} X ${item.quantity}`}{" "}
                                {finalAmount.discountApplied &&
                                  discountVal === 0 && finalAmount.discountValue !=0 && (
                                    <p>
                                      {" "}
                                      <s>₹{item.item_total}</s>{" "}
                                      <span style={{ color: "red" }}>
                                        - (₹ {finalAmount.calculatedDiscount}){" "}
                                        {finalAmount.discountValue}
                                        {finalAmount.discountType == 1
                                          ? "%"
                                          : "₹"}{" "}
                                      </span>
                                    </p>
                                  )}
                                {item.is_discount && (
                                  <p>
                                    {" "}
                                    <s>₹{item.item_total}</s> ₹ {discountVal}{" "}
                                    <span style={{ color: "red" }}>
                                      - {item.is_discount_chng?item.discount_value:item.discount_val}{item.is_discount_chng?item.discount_type==="percentage"?"%":"₹":""}{" "}
                                    </span>
                                  </p>
                                )}
                              </p>
                              {/* {canApplyDiscount && (
															<div className="d-flex gap-2 align-items-center">
															<select
																value={item.discntType || ""}
																onChange={(e) =>
																handleDiscountChnge(index, e.target.value, item.discountValue)
																}
															>
																<option value=""></option>
																<option value="percentage">%</option>
																<option value="flat">₹</option>
															</select>

															<input
																type="number"
																placeholder="Enter discount"
																value={item.discountValue || ""}
																onChange={(e) =>
																handleDiscountChnge(index, item.discountType, parseFloat(e.target.value) || 0)
																}
															/>
															</div>
														)} */}
                              {canApplyDiscount && ( 
                              <div className="d-flex gap-2 align-items-center">
                                <select
                                  value={item.discount_type || ""}
                                  onChange={(e) =>
                                    handleDiscountChnge(
                                      index,
                                      e.target.value,
                                      item.discount_value
                                    )
                                  }
                                >
                                  <option value="">Select</option>
                                  <option value="percentage">%</option>
                                  <option value="flat">₹</option>
                                </select>

                                <input
                                  type="number"
                                  placeholder="Enter discount"
                                  value={item.discount_value || ""}
                                  onChange={(e) =>
                                    handleDiscountChnge(
                                      index,
                                      item.discount_type,
                                      parseFloat(e.target.value) || 0
                                    )
                                  }
                                />
                              </div>
                              )}

                              {item.is_complementary ? (
                                <p>₹0</p>
                              ) : (
                                <p>₹{itemTotal}</p>
                              )}

                              <Label
                                check
                                className="d-flex align-items-center"
                              >
                                <Input
                                  type="checkbox"
                                  checked={item.is_complementary}
                                  onChange={(e) =>
                                    handleComplementary(item, e.target.checked)
                                  }
                                />
                                <span className="ms-1">
                                  Mark as Complementary
                                </span>
                              </Label>
                            </div>
                            <div>
                              <Edit
                                size={15}
                                onClick={() => handleEditClick(item)}
                                className="me-1 cursor-pointer"
                              />
                              <Trash
                                size={15}
                                onClick={() => handleDeleteClick(item)}
                                className="cursor-pointer"
                              />
                            </div>
                          </div>
                        </>
                      );
                    })}
                  </CardText>
                </CardBody>
              </Card>
            ) : (
              <p>No items in the cart</p>
            )}
          </Col>
          <Col md="12">
            <Card>
              <CardBody>
                <Row>
                  <div>
                    <p> Discount Type:</p>
                    <div className="d-flex gap-2 flex-wrap">
                      {/*   */}

                      <div>
                        <div className="d-flex gap-1">
                          <div>
                            {" "}
                            <Input
                              type="radio"
                              className=""
                              name="discountType"
                              value="Percentage"
                              checked={selectedOption === "Percentage"}
                              onChange={handleChange}
                            />
                          </div>
                          <div>
                            <Label>Percentage</Label>
                          </div>
                        </div>
                      </div>
                      {/* <div>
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

											</div> */}
                    </div>
                  </div>
                  {selectedOption === "Percentage" && (
                    <div className="my-1">
                      <Col md={12} className="d-flex align-items-center">
                        <div
                          className="d-flex gap-2"
                          style={{ marginLeft: "11px" }}
                        >
                          <div>
                            {" "}
                            <label for="discountval" className="mr-2">
                              Discount
                            </label>
                          </div>
                          <div>
                            {" "}
                            <Input
                              id="discountval"
                              type="text"
                              placeholder="Discount Val"
                              value={discountVal}
                              onChange={handleDiscountChange}
                            />
                          </div>
                        </div>
                      </Col>
                    </div>
                  )}
                </Row>
              </CardBody>
            </Card>
          </Col>
          <Col md="12">
            <Card>
              <CardBody>
                <Row>
                  <div>
                    <div className="my-1">
                      <Col md={12} className="d-flex align-items-center">
                        <div
                          className="d-flex gap-2"
                          style={{ marginLeft: "11px" }}
                        >
                          <div>
                            <label for="subtotal" className="mr-2">
                              Sub total
                            </label>
                          </div>
                          <div>
                            <Input
                              id="subtotal"
                              type="number"
                              placeholder="Sub total"
                              value={subTotal}
                            />
                          </div>
                        </div>
                      </Col>
                    </div>
                    <div className="my-1">
                      <Col md={12} className="d-flex align-items-center">
                        <div
                          className="d-flex gap-2"
                          style={{ marginLeft: "11px" }}
                        >
                          <div>
                            {" "}
                            <label for="discounttotal" className="mr-2">
                              Discount total
                            </label>
                          </div>
                          <div>
                            {" "}
                            <Input
                              id="discounttotal"
                              type="text"
                              placeholder="Discount total"
                              //value={customerItems?.total_discount}
                              value={cakeDiscountTotal}
                            />
                          </div>
                        </div>
                      </Col>
                    </div>
                    <div>
                      <Col md={12} className="d-flex align-items-center">
                        <div className="d-flex gap-1">
                          <div>
                            {" "}
                            <label for="grandTotal" className="mr-2">
                              Grand Total
                            </label>
                          </div>
                          <div>
                            {" "}
                            <Input
                              id="grandTotal"
                              type="number"
                              placeholder="Grand Total"
                              //value={customerItems?.item_total}
                              value={grandTotal}
                            />
                          </div>
                        </div>
                      </Col>
                    </div>
                  </div>
                </Row>
              </CardBody>
            </Card>
          </Col>
        </div>
      </Row>

      <Modal isOpen={modal} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Edit Product</ModalHeader>
        <ModalBody>
          {currentProduct && (
            <div>
              <div>
                <label>Product Name</label>
                <Input
                  type="text"
                  className="mt-1"
                  value={
                    currentProduct.variant
                      ? currentProduct.variant_name
                      : currentProduct.product_name
                  }
                  readOnly={true}
                />
              </div>
              <div className="my-1">
                <label>Quantity</label>
                <div className="d-flex align-items-center mt-1">
                  <Button
                    color="secondary"
                    onClick={handleDecrement}
                    style={{ marginRight: 10 }}
                  >
                    -
                  </Button>
                  <Input
                    type="number"
                    value={currentProduct.quantity}
                    onChange={(e) =>
                      setCurrentProduct({
                        ...currentProduct,
                        quantity: e.target.value,
                        price:
                          currentProduct.price *
                          (e.target.value / currentProduct.quantity), // Adjust price based on the new quantity
                      })
                    }
                    style={{ textAlign: "center" }}
                  />
                  <Button
                    color="secondary"
                    onClick={handleIncrement}
                    style={{ marginLeft: 10 }}
                  >
                    +
                  </Button>
                </div>
              </div>
              {/* <div>
                <label>Price</label>
                <Input 
                  type="number" 
                  value={currentProduct.price} 
                  onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })} 
                />
              </div> */}
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" outline onClick={toggleModal}>
            Cancel
          </Button>
          <Button color="primary" onClick={handleUpdateQty}>
            Add Item
          </Button>{" "}
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default Product;
