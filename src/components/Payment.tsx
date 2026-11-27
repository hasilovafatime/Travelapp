'use client'
import React, { useState } from "react";
import Cards from "react-credit-cards-2";
import "react-credit-cards-2/dist/es/styles-compiled.css";

interface CardState {
  cvc: string;
  expiry: string;
  focus: string;
  name: string;
  number: string;
  [key: string]: string;
}

const Payment: React.FC = () => {
  const [cardData, setCardData] = useState<CardState>({
    cvc: "",
    expiry: "",
    focus: "",
    name: "",
    number: "",
  });

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setCardData((prev) => ({ ...prev, focus: e.target.name }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCardData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div id="PaymentForm">
      <Cards
        cvc={cardData.cvc}
        expiry={cardData.expiry}
        focused={cardData.focus as any}
        name={cardData.name}
        number={cardData.number}
      />
      
      <div className="payment-form">
        <div style={{ marginTop: "20px" }} className="input-group">
          <label>Kart nömrəsi <span>*</span></label>
          <input
            type="tel"
            name="number"
            placeholder="Kart nömrəsi"
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            required
          />
        </div>

        <div className="input-group">
          <label>Kartdakı ad <span>*</span></label>
          <input
            type="text"
            name="name"
            placeholder="Ad Soyad"
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            required
          />
        </div>

        <div className="input-group">
          <label>Bitmə tarixi <span>*</span></label>
          <input
            type="text"
            name="expiry"
            placeholder="MM/YY"
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            required
          />
        </div>

        <div className="input-group">
          <label>CVC <span>*</span></label>
          <input
            type="tel"
            name="cvc"
            placeholder="CVC"
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            required
          />
        </div>
      </div>
    </div>
  );
};

export default Payment;