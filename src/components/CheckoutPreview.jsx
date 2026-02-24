import React from "react";

const CheckoutPreview = ({ buttonText, backgroundColor }) => {
  return (
    <div style={{ backgroundColor: backgroundColor }}>
      <button className="btn-preview">{buttonText}</button>
    </div>
  );
};

export default CheckoutPreview;
