import React, { useEffect, useState } from "react";
import CheckoutForm from "./CheckoutForm";
import CheckoutPreview from "./CheckoutPreview";
import { getMockResponse } from "../utils/api";

const Checkout = () => {
  const [customisations, setCustomisations] = useState(null);
  const [buttonText, setButtonText] = useState(null);
  const [backgroundColor, setBackgroundColor] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({
    buttonText: null,
    backgroundColor: null
  });
  const [isDisableSave, setIsDisableSave] = useState(false);
  const [isDisableReset, setIsDisableReset] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!buttonText && !backgroundColor) return;
    validateForm();
    isBtnDisable();
  }, [buttonText, backgroundColor, customisations]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const data = await getMockResponse();
      setCustomisations(data.customisations);
      setButtonText(data.customisations.buttonText);
      setBackgroundColor(data.customisations.backgroundColor);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = () => {
    const buttonTextError = validateButtonText();
    const backgroundColorError = validateBackgroundColor();

    errorDisableBtn(buttonTextError, backgroundColorError);
    setError((prev) => {
      return {
        buttonText: buttonTextError,
        backgroundColor: backgroundColorError
      };
    });
  };

  const validateButtonText = () => {
    if (buttonText === "") {
      return "button text required";
    } else if (buttonText.length > 0 && buttonText.length < 3) {
      return "minimum 3 characters required";
    }
    return null;
  };

  const validateBackgroundColor = () => {
    if (!backgroundColor.startsWith("#") || backgroundColor.length <= 3) {
      return "not a valid hex code";
    }
    return null;
  };

  const isBtnDisable = () => {
    if (
      customisations.buttonText === buttonText &&
      customisations.backgroundColor === backgroundColor
    ) {
      setIsDisableSave(true);
      setIsDisableReset(true);
    } else {
      setIsDisableReset(false);
    }
  };

  const errorDisableBtn = (buttonTextError, backgroundColorError) => {
    if (buttonTextError !== null || backgroundColorError !== null) {
      setIsDisableSave(true);
    } else {
      setIsDisableSave(false);
    }
  };

  const handleSave = () => {
    const newCustomisations = {
      buttonText,
      backgroundColor
    };
    setCustomisations(newCustomisations);
  };

  const handleReset = () => {
    setButtonText(customisations.buttonText);
    setBackgroundColor(customisations.backgroundColor);
  };

  if (isLoading) return <div>Loading...</div>;

  if (!customisations) return;

  return (
    <div>
      <button type="button" disabled={isDisableReset} onClick={handleReset}>
        Reset
      </button>
      <button type="button" disabled={isDisableSave} onClick={handleSave}>
        Save
      </button>
      <div className="customisation-container">
        <CheckoutForm
          buttonText={buttonText}
          setButtonText={setButtonText}
          backgroundColor={backgroundColor}
          setBackgroundColor={setBackgroundColor}
          error={error}
        />
        <CheckoutPreview
          buttonText={buttonText}
          backgroundColor={backgroundColor}
        />
      </div>
    </div>
  );
};

export default Checkout;
