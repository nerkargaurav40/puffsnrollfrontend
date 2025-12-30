// ** React Imports
import { useRef, useState } from "react";

// ** Custom Components
import Wizard from "@components/wizard";

// ** Steps

import OrderForm from "./steps/OrderForm";
import OrderPreview from "./steps/OrderPreview";

const index = () => {
  //** States */
  const [productData, setProductData] = useState(null);

  const handleStoreData = (data) => {
    setProductData(data);
  };

  

  // ** Ref
  const ref = useRef(null);

  // ** State
  const [stepper, setStepper] = useState(null);

  const steps = [
    {
      id: "account-details",
      title: "Select Product",
      subtitle: "Select The Product",
      content: <OrderForm stepper={stepper} store={handleStoreData} />,
    },
    {
      id: "personal-info",
      title: "Product Over View",
      subtitle: "Product over view",
      content: <OrderPreview stepper={stepper} />,
    },
  ];

  return (
    <div className="horizontal-wizard">
      <Wizard instance={(el) => setStepper(el)} ref={ref} steps={steps} />
    </div>
  );
};

export default index;
