import React from "react";

const CheckoutForm = ({
  buttonText,
  setButtonText,
  backgroundColor,
  setBackgroundColor,
  error
}) => {
  return (
    <div className="checkout-form">
      <label>
        Button Text:
        <input
          type="text"
          name="buttonText"
          value={buttonText}
          onChange={(e) => setButtonText(e.target.value)}
        ></input>
        {error.buttonText && <p className="error">{error.buttonText}</p>}
      </label>
      <label>
        Background Color:
        <input
          type="text"
          name="backgroundColor"
          value={backgroundColor}
          onChange={(e) => setBackgroundColor(e.target.value)}
        ></input>
        {error.backgroundColor && (
          <p className="error">{error.backgroundColor}</p>
        )}
      </label>
    </div>
  );
};

export default CheckoutForm;
