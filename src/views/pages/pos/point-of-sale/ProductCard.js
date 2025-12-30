import React, { useContext } from "react";
import { Card, CardBody, CardText, Col, Row } from "reactstrap";
import img3 from "@src/assets/images/slider/06.jpg";
import { POSContext } from "./index";

const ProductCard = () => {
  const { productData, filteredData, getVariations, invoiceDate } = useContext(POSContext);
  const scrollStyles = {
    height: "420px",
    overflowY: "scroll",
    overflowX: "hidden",
    scrollbarWidth: "thin",
    scrollbarColor: "#888 #f1f1f1",
  };

  const webkitStyles = `
    ::-webkit-scrollbar {
      width: 5px;
    }
    ::-webkit-scrollbar-thumb {
      background-color: #888;
      border-radius: 10px;
    }
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
  `;

  function toDateOnly(dateString) {
    const d = new Date(dateString);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function isProductAvailableOnDate(product, selectedDate) {
    const checkDate = toDateOnly(selectedDate);
  const monthStart = new Date(checkDate.getFullYear(), checkDate.getMonth(), 1);
  const monthEnd = new Date(checkDate.getFullYear(), checkDate.getMonth() + 1, 0);

  // Determine category
  const category = product.category_title?.toLowerCase();

  const isCakePastry = category === "cake" || category === "cakes" || category === "pastry";
  const isFarsanBeveragesGrocery =
    category === "farsan" || category === "beverages" || category === "grocery";

  // Helper to check stock/variant
  const checkArray = (arr) => {
    if (!Array.isArray(arr)) return false;

    return arr.some((item) => {
      if (!item.expiryDate || item.stock <= 0) return false;
      const expiry = toDateOnly(item.expiryDate);

      if (isCakePastry) {
        // check if expiry is in same month as selectedDate
        return expiry >= monthStart && expiry <= monthEnd;
        //return checkDate <= expiry;
      } else if (isFarsanBeveragesGrocery) {
        // check if selectedDate is <= expiry
        return checkDate <= expiry;
      }
      return false;
    });
  };

  // Check product-level stock and variant-level stock
  return checkArray(product.stock) || checkArray(product.variants);
  }



  const styleElement = <style>{webkitStyles}</style>;
  const dataRender = () => (filteredData.length ? filteredData : productData);
  
  
  return (
    <>
      {styleElement}

      <div style={scrollStyles}>
        <Row className="p-1 ">
          {dataRender().map((row, idx) => {
           /*  const selectedDate = invoiceDate ? new Date(invoiceDate) : new Date();
            const startOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
            const endOfMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 0);
            let hasValidVariant = false;
            let hasStock = false;
            const today = new Date();
            //console.log(startOfMonth);
            //console.log(endOfMonth);
            
            
            if (invoiceDate) {
              // 🔹 For selected month
              hasValidVariant =
                Array.isArray(row.variants) &&
                row.variants.some((variant) => {
                  if (!variant.expiryDate || variant.expiryDate === null) return false;
                  const expiry = new Date(variant.expiryDate);
                  return expiry >= startOfMonth && expiry <= endOfMonth;
                });

              hasStock =
                Array.isArray(row.stock) &&
                row.stock.some((stk) => {
                  if (!stk.expiryDate || stk.expiryDate === null) return false;
                  const expiry = toDateOnly(stk.expiryDate);
                  return expiry >= startOfMonth && expiry <= endOfMonth;
                });
            } else {
              // 🔹 Default (today onwards)
              hasValidVariant =
                Array.isArray(row.variants) &&
                row.variants.some((variant) => {
                  if (!variant.expiryDate || variant.expiryDate === null) return false; // ✅ null check

                  const expiry = new Date(variant.expiryDate);
                  return expiry >= today;
                });

              hasStock =
                Array.isArray(row.stock) &&
                row.stock.some((stk) => {
                  if (!stk.expiryDate || stk.expiryDate === null) return false; // ✅ null check

                  const expiry = toDateOnly(stk.expiryDate);
                  return expiry >= today;
                });
            }
            const isClickable = hasValidVariant || hasStock;
           console.log(row.productName+'==>varient'+hasValidVariant);
           console.log(row.productName+'==>stock'+hasStock); */
          const selectedDate = invoiceDate ? new Date(invoiceDate) : new Date();
          const isClickable = isProductAvailableOnDate(row, selectedDate);

         // console.log(row.productName + " ==> available: " + isClickable);
            

  return (
    <Col sm="12" md="3" lg="4" key={idx}>
      <Card>
        <CardBody
          className={`btn ${!isClickable ? "disabled" : ""}`}
          style={{
            margin: "-10px -14px",
            cursor: isClickable ? "pointer" : "not-allowed",
          }}
          onClick={() => isClickable && getVariations(row)}
        >
          <img
            className="img-fluid my-2"
            src={row.productImage}
            alt="Card cap"
            style={{
              objectFit: "cover",
              width: "100%",
              height: "auto",
              opacity: isClickable ? 1 : 0.5,
            }}
          />
          {isClickable ? (
            <CardText>{row.productName}</CardText>
          ) : (
            <CardText style={{ color: "red" }}>{row.productName} - Out of stock</CardText>
          )}
        </CardBody>
      </Card>
    </Col>
  );
})}

        </Row>
      </div>
    </>
  );
};

export default ProductCard;

// className='' style={{margin: '-5px -14px'}}

//with scroll

// import React from 'react';
// import { Card, CardBody, CardText, Col, Row } from 'reactstrap';

// import img3 from '@src/assets/images/slider/06.jpg';

// const ProductCard = () => {
//   return (
//     <div style={{ height: '450px', overflowY: 'scroll', overflowX: 'hidden', }}>
//       <Row>
//         {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((_, idx) => (
//           <Col sm='12' md='3' lg='4' key={idx}>
//             <Card>
//               <CardBody>
//                 <img
//                   className='img-fluid my-2'
//                   src={img3}
//                   alt='Card cap'
//                   style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
//                 />
//                 <CardText>Sample {idx + 1}</CardText>
//               </CardBody>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </div>
//   );
// };

// export default ProductCard;

//without scroll

// import React from 'react'
// import { Card, CardBody, CardLink, CardText, Col, Row } from 'reactstrap'

// import img3 from '@src/assets/images/slider/06.jpg'

// const ProductCard = () => {
//   return (
//     <Row>
//        {[1,2,3,4,5,6,7,8,9,].map((_,idx)=><Col sm='12' md="4" lg='4'>
//   <Card>
//             <CardBody>

//               <img className='img-fluid my-2' src={img3} alt='Card cap' />
//               <CardText>sample</CardText>
//               {/* <CardLink href='/' onClick={e => e.preventDefault()}>
//                 Card Link
//               </CardLink>
//               <CardLink href='/' onClick={e => e.preventDefault()}>
//                 Another Link
//               </CardLink> */}
//             </CardBody>
//           </Card>
//    </Col>)}

//     </Row>
//   )
// }

// export default ProductCard
