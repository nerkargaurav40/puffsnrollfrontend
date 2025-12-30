import React, { createContext, useEffect, useState } from "react";
import { useLocation, Navigate } from "react-router-dom";
// ** Reactstrap Imports
import {
  Button,
  Card,
  CardTitle,
  CardBody,
  CardText,
  CardSubtitle,
  CardLink,
  CardImg,
  Input,
  Row,
  Col,
  Modal,
  ModalHeader,
  ModalBody,
} from "reactstrap";

// ** Images
import useJwt from "@src/auth/jwt/useJwt";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import SelectSearchBar from "./SelectSearchBar";
import CustomButton from "./CustomButton";
import Radio from "./Radio";
import TotalSearchBar from "./TotalSearchBar";
import InvoiceSearchBar from "./InvoiceSearchBar";
import PaymentButton from "./PaymentButton";
import CustomerButton from "./CustomerButton";
import Product from "./Product";
import { event } from "jquery";
import CustomerDetails from "./CustomerDetails";

export const POSContext = createContext({});

const CardTitles = () => {
  const location = useLocation();
  //const order = location.state?.orderData ?? null; 
  
  const [order,setOrder] = useState(location.state?.orderData ?? null);
  const [filteredData, setFilteredData] = useState([]);
  const [productData, setProductData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState({});
  const [variations, setVariations] = useState([]);
  const [customer, setCustomer] = useState([]);
  //const [walkinCustomer, setWalkinCustomer] = useState(order?.userDetails?? order.userDetails: []);
  const [walkinCustomer, setWalkinCustomer] = useState(order?.userDetails[0] ?? []);
 const [customerItems, setCustomerItems] = useState([]);
  
  const [selectedCustomer, setSelectedCustomer] = useState(order?.userDetails ?? 0);
  const [isDiscount, setIsDiscount] = useState(0);
  const [discountApply, setDiscountApply] = useState(false);
  const [selectedCartItem, setSelectedCartItem] = useState(order?.orderDetails ?? []);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [invoiceDate, setInvoiceDate] = useState(order?.orderDate ?? null);
  const [grandTotal, setGrandTotal] = useState(0);
  const [cakeDiscountTotal, setCakeDiscountTotal] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [modal, setModal] = useState(false);

  const handleFilter = (event) => {
    const { value } = event.target;

    if (!value) setFilteredData([]);

    const restData = [...productData].filter((product) => {
      const { productName } = product;
      return productName.toLowerCase().includes(value.toLowerCase());
    });

    setFilteredData(restData);
  };
  const getVariations = (product) => {
    if(product?.productCategory==19)
    {
      setDiscountApply(true);
    }else{
      setDiscountApply(false);
    }
    if (product.id) {
      (async () => {
        if(selectedCustomer?.uid)
        {
          try {
            console.log(invoiceDate);

            
            
            //const response = await useJwt.getProdcutVarients(
            const response = await useJwt.getOutletVarients(
              `?product_id=${product.id}&dt=${invoiceDate}`
            );
            console.log(response);
          

            //reset({ ...data, productType: 1 });
            const fetchedVariations = response.data.map((variation) => ({
              ...variation,
              quantity: 1, // Default quantity is 1
              finalAmount: variation.price, // Default final amount = rate * quantity
              discount: 0,
              
            }));
          
            
            setVariations(fetchedVariations);
            console.log('VriATION',variations);
            setSelectedProduct({
              id: product.id,
              category_title: fetchedVariations[0]?.category_title,
              name: fetchedVariations[0]?.product_name || "Unknown Product", // Safeguard for no product name
            });
            setIsModalOpen(true);
          } catch (e) {
            console.log(`unable to fetch date to edit`, e);
            if (
              e.response &&
              e.response.status === 404 
            ) {
              // Add the product directly to cart && e.response.data?.detail === "No variants found for this product."
              
              const directCartItem = {
                product: product.id,
                quantity: 1,
                customerID: selectedCustomer?.uid,
              };

              try {
                const response = await useJwt.addCustomerItem(directCartItem);
                setSelectedCartItem((prev) => [...prev, response.data]);
                alert("Product added to cart successfully (no variants).");
              } catch (addError) {
                console.error("Error adding direct product to cart:", addError);
                alert("Failed to add product to cart.");
              }
            } else {
              console.error("Unexpected error fetching product variants:", e);
              alert("Failed to fetch product variants.");
            }
          }
        }else{
          alert("Please select customer first");
        }
      })();
    }
  };

  const toDateOnly = (dateStr) => {
    const d = new Date(dateStr);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const today = toDateOnly(new Date());

  let startOfMonth = null;
  let endOfMonth = null;

  if (invoiceDate) {
    const selected = new Date(invoiceDate);
    startOfMonth = new Date(selected.getFullYear(), selected.getMonth(), 1);
    endOfMonth = new Date(selected.getFullYear(), selected.getMonth() + 1, 0); // last day of month
  }
  
  

  const handleQuantityChange = (index, value) => {
    const newVariations = [...variations];
    console.log(newVariations);
    
    let quantity = 0;
    if (value === "") {
      newVariations[index].quantity = ""; // Clear the quantity
      newVariations[index].finalAmount = 0;
    } else {
      quantity = parseInt(value, 10);
      // Ensure the quantity is a valid number and greater than 0
      if (isNaN(quantity) || quantity <= 0) {
        quantity = 1;
      }
    }

    newVariations[index].quantity = quantity;
    newVariations[index].discount = ((newVariations[index].price * quantity) * (isDiscount / 100)).toFixed(2);
    newVariations[index].finalAmount = ((newVariations[index].price * quantity) - newVariations[index].discount);
    console.log(newVariations[index].discount);
    console.log(newVariations[index].finalAmount);
    
    
    setVariations(newVariations);
  };

  const handleCheckboxChange = (index) => {
    const updatedVariations = [...variations];
    updatedVariations[index].isChecked = !updatedVariations[index].isChecked;
    updatedVariations[index].quantity = ""; // Reset quantity when unchecked
    setVariations(updatedVariations);
  };

  const handleAddToCart = async () => {
    const cartData = variations
      .filter((variation) => variation.isChecked && variation.quantity > 0)
      .map((variation) => ({
        product: selectedProduct.id, // Assuming selectedProduct is available in state
        variant: variation.variant,
        quantity: variation.quantity,
        customerID: selectedCustomer.uid,
        isdiscount: (discountApply && isDiscount > 0)?true:false,
        discount_val: (discountApply && isDiscount > 0)?isDiscount:0,
        cal_discount: (discountApply && isDiscount > 0)?variation.discount:0,
        final_amt: (discountApply && isDiscount > 0)?variation.finalAmount:0,
      }));
    console.log(cartData);
    if (!cartData || cartData.length === 0) {
      alert("Cart data is empty. Please add items before proceeding.");
      return; // Exit the function
    }
    /* await Promise.all(
      cartData.map((variation) => {
        if (variation.id) {
          ress = useJwt.updateProductVariants(variation.id, variation);
        } else {
          console.log(variation);
          const additions = cartData
            .filter((variation) => !variation.id) // Exclude `id` for additions
            .map(({ id, ...rest }) => rest);
          ress = useJwt.addCustomerItem(additions);
        }
        console.log(ress);
      })
    ); */
    try {
      const responses = [];
      for (let item of cartData) {
        const response = await useJwt.addCustomerItem(item); // Assuming /cart/ is the endpoint
        console.log(response.data);
        responses.push(response.data);
      }
      setSelectedCartItem(responses);
      alert("Products added to cart successfully!");
      setVariations([]); // Clear variations
      setSelectedProduct(null); // Reset selected product
      setIsModalOpen(false); // Close the modal
    } catch (error) {
      console.error("Error adding products to cart:", error);
      alert("Failed to add products to cart.");
    }
  };
  const handleUpdateQty = async () => {
    /* setProducts(
        products.map((product) =>
          product.id === currentProduct.id ? currentProduct : product
        )
      ); */
    console.log(currentProduct);
    try {
      const payload = {
        quantity: parseInt(currentProduct.quantity),
      };

      const response = await useJwt.updateCartItems(currentProduct.id, payload);
      console.log("Updated item:", response.data);

      // Refresh cart items
      //const resdata = await useJwt.getCustomerItem(currentProduct.id);
      setSelectedCartItem(response.data.items);
      setGrandTotal(response.data.item_total);
      setModal(false);
    } catch (e) {
      console.error("Update failed", e);
    }
    //toggleModal();
  };

  const handleDeleteClick = async (data) => {
    console.log(data);
    try {
      const payload = {
        quantity: 0,
      };

      const response = await useJwt.updateCartItems(data.id, payload);
      console.log("Updated item:", response.data);

      // Refresh cart items
      const resdata = await useJwt.getCustomerItem(data.cart);
      setSelectedCartItem(resdata.data.items);
      setGrandTotal(resdata.data.item_total);
      setModal(false);
    } catch (e) {
      console.error("Update failed", e);
    }
  };

  async function getAllCustomer() {
    try {
      const { data } = await useJwt.getAllUser();
      setCustomer(data);
    } catch (e) {}
  }

  async function getWalkinCustomer() {
    try {
      const { data } = await useJwt.getWalkinUser("?is_walkin=1");
      if (!data || data.length === 0) {
        setWalkinCustomer([
          {
            id: 35,
            email: "walkin@gmail.com",
            outletName: null,
            food_license: null,
            shopactImage: null,
            waterConnectionImage: null,
            bankPassbookImage: null,
            partnershipDeed: null,
            first_name: "Walkin",
            last_name: "User",
            mobile: "1234567899",
            role: "customer",
            user_type: 7,
            Address: "NA",
            created_by: 1,
            uid: "306dacbc-2c35-45f6-959d-0ca94c8d58c6",
            is_employee: false,
            cod: false,
            discount: false,
            gstno: null,
            fssaino: null,
          },
        ]);
      } else {
        setWalkinCustomer(data);
      }
    } catch (e) {}
  }

  useEffect(() => {
    (async () => {
      try {
        const { data } = await useJwt.getProduct();
        setProductData([...data]);
      } catch (e) {
        console.log(e);
      }
      getAllCustomer();
      getWalkinCustomer();
    })();
  }, []);

  useEffect(() => {
    if(selectedCustomer.discount)
    {
      setIsDiscount(selectedCustomer.discount_value);
    }else{
      if(selectedCustomer.is_employee)
      {
        setIsDiscount(20);
      }
    }
  },[selectedCustomer]);
 
 
  useEffect(() => {
    //console.log("Updated Variations:", variations);
  }, [variations]);
  useEffect(()=>{
    //console.log("Invoice Date Changed:", invoiceDate);
    if(invoiceDate){
      (async () => {
        try {
          const { data } = await useJwt.getProduct('?date='+invoiceDate);
          setProductData([...data]);
        } catch (e) {
          console.log(e);
        }
      })();
    }
  },[invoiceDate]);
  return (
    <POSContext.Provider
      value={{
        handleFilter,
        productData,
        filteredData,
        getVariations,
        customer,
        walkinCustomer,
        selectedCustomer,
        setSelectedCustomer,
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
        setInvoiceDate,
        invoiceDate,
        setOrder,
        order,
        setCustomerItems,
        customerItems
      }}
    >
      <Card style={{ backgroundColor: "#E1DADA" }}>
        <CardBody>
          <Row>
            <Col sm="12" md="7" lg="7">
              <SearchBar />
              <CustomerDetails />
              <ProductCard />
            </Col>
            <Col sm="12" md="5" lg="5">
              <CustomerButton />
              <SelectSearchBar />
              <CustomButton />
              <Product />
              {/* <Radio /> */}
              {/* <TotalSearchBar /> */}
              <InvoiceSearchBar />
              <PaymentButton />
            </Col>
          </Row>
        </CardBody>
      </Card>
      {/* Variations Modal */}
      <Modal
        className={"modal-xl modal-dialog-centered"}
        isOpen={isModalOpen}
        toggle={() => setIsModalOpen(!isModalOpen)}
      >
        <ModalHeader toggle={() => setIsModalOpen(!isModalOpen)}>
          Variations for Product {selectedProduct?.name}
        </ModalHeader>
        <ModalBody>
          {variations.length > 0 ? (
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Weight</th>
                  <th>Unit</th>
                  <th>Rate</th>
                  <th>Quantity</th>
                {discountApply && isDiscount > 0 && (
                  <>
                    <th>Amount</th>
                    <th>Discount</th>
                    <th>Discount val</th>
                    <th>Final Amount</th>
                  </>
                )}
                {!discountApply || isDiscount === 0 ? <th>Final Amount</th> : null}
                </tr>
              </thead>
              <tbody>
                
                {variations.map((variation, index) => {
                  const selectedDate = invoiceDate ? new Date(invoiceDate) : new Date();
                  const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
                  const endOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
                  const today = new Date();

                  const categoryTitle = selectedProduct?.category_title?.toLowerCase();

                  //let hasStock = Number(variation.stock) && Number(variation.stock) > 0;
                  let hasStock = Number(variation.stock) > 0;
                  console.log(startOfMonth);
                  console.log(endOfMonth);
                  
                  
                  console.log(variation);
                  console.log(categoryTitle);
                  console.log(selectedProduct);
                   console.log("variation.stock:", variation.stock, "Number:", Number(variation.stock));
                    console.log("categoryTitle:", categoryTitle);
                    console.log("initial hasStock:", hasStock);
                  // ✅ Expiry date check
                  if (variation.ExpiryDate) {
                    const expiry = new Date(variation.ExpiryDate + "T00:00:00"); // full day valid
                      console.log("selectedDate instance:", selectedDate instanceof Date);
                      console.log("expiry instance:", expiry instanceof Date);
                    if (["cake","cakes", "pastry"].includes(categoryTitle)) {
                     
                     
                      // ✅ Cakes/Pastries: expiry must fall in selected month
                      hasStock = hasStock && expiry >= startOfMonth && expiry <= endOfMonth;
                    } else if (["farsan", "beverages", "grocery"].includes(categoryTitle)) {
                      // ✅ Farsan/Beverages/Grocery: selected date must be before expiry
                      hasStock = hasStock && selectedDate <= expiry;
                    } else {
                      // ✅ Default: expiry must be today or later
                      hasStock = hasStock && expiry >= today;
                    }
                   
                    console.log("Product:", variation.product_name);
                    console.log("Expiry Raw:", variation.ExpiryDate);
                    console.log("Expiry Parsed:", variation.ExpiryDate ? new Date(variation.ExpiryDate + "T23:59:59") : null);
                    console.log("Selected Date:", selectedDate);
                    console.log("Has Stock:", hasStock);
                  } else {
                    // ✅ Agar expiry date hi nahi hai → hamesha Out of Stock
                    hasStock = false;
                  }
                  return (
                  <tr key={index}>
                    {console.log(hasStock)
                    }
                    
                    <td>
                      <Input
                        type="checkbox"
                        id={`select-${index}`}
                        checked={variation.isChecked || false}
                        onChange={() => hasStock && handleCheckboxChange(index)}
                        disabled={!hasStock}
                      />
                        {!hasStock && (
                          <span style={{ color: "red" }}  className="text-red-600 text-sm font-semibold mt-1">
                            Out of Stock
                          </span>
                        )}
                    </td>
                    <td>{variation.weight}</td>
                    <td>{variation.unit}</td>
                    <td>₹ {variation.price}</td>
                   
                    
                    <td>
                      {variation.isChecked && (
                        <Input
                          id={`quantity-${index}`}
                          type="number"
                          value={variation.quantity || ""}
                          onChange={(e) =>
                            handleQuantityChange(index, e.target.value)
                          }
                          style={{ width: "80px" }}
                        />
                      )}
                    </td>
                      {discountApply && isDiscount > 0 && variation.isChecked && (
                        <>
                          <td>₹ {(variation.price * (variation.quantity || 0)).toFixed(2)}</td>
                          <td>{isDiscount}%</td>
                          <td>
                            <Input
                              type="number"
                              value={variation.discount || ""}
                              readOnly
                              style={{ width: "80px" }}
                            />
                          </td>
                          <td>
                            <Input
                              type="number"
                              value={variation.finalAmount || ""}
                              readOnly
                              style={{ width: "80px" }}
                            />
                          </td>
                        </>
                      )}

                     
                      {(!discountApply || isDiscount === 0) && variation.isChecked && (
                        <td>
                          ₹ {(variation.price * (variation.quantity || 0)).toFixed(2)}
                        </td>
                      )}
                  </tr>);
                })} 
                {/* {selectedProduct?.variants?.map((variation, idx) => {
                  const selectedDate = invoiceDate ? new Date(invoiceDate) : new Date();
                  const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
                  const endOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
                  const today = new Date();

                  const categoryTitle = selectedProduct?.category_title?.toLowerCase();
                  let hasStock = Number(variation.stock) > 0;
                  console.log(variation);
                  console.log(selectedProduct);
                  
                  if (variation.ExpiryDate) {
                    const expiry = toDateOnly(variation.ExpiryDate);

                    if (["cake", "pastry"].includes(categoryTitle)) {
                      // ✅ Cakes/Pastries: expiry must fall in selected month
                      hasStock = hasStock && expiry >= startOfMonth && expiry <= endOfMonth;
                    } else if (["farsan", "beverages", "grocery"].includes(categoryTitle)) {
                      // ✅ Farsan/Beverages/Grocery: selected date must be before expiry
                      hasStock = hasStock && selectedDate <= expiry;
                    } else {
                      // ✅ Default: expiry must be today or later
                      hasStock = hasStock && expiry >= today;
                    }
                  } else {
                    // No expiry date
                    if (["cake", "pastry"].includes(categoryTitle)) {
                      hasStock = false; // ❌ Cakes/Pastries must have expiry
                    }
                    // ✅ Farsan/Beverages/Grocery: null expiry allowed → keep hasStock as is
                  }

                  return (
                    <tr
                      key={idx}
                      style={{
                        cursor: hasStock ? "pointer" : "not-allowed",
                        opacity: hasStock ? 1 : 0.5,
                      }}
                      onClick={() => hasStock && handleSelectVariation(variation)}
                    >
                      <td>{variation.batchNo || "-"}</td>
                      <td>{variation.price}</td>
                      <td>{variation.stock}</td>
                      <td>{variation.ExpiryDate ? toDateOnly(variation.ExpiryDate).toLocaleDateString() : "N/A"}</td>
                    </tr>
                  );
                })} */}
              </tbody>
            </table>
          ) : (
            <p>No variations available for this product.</p>
          )}
          <Button color="success" onClick={handleAddToCart}>
            Add to Cart
          </Button>
          <Button color="primary" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
        </ModalBody>
      </Modal>
    </POSContext.Provider>
  );
};

export default CardTitles;
