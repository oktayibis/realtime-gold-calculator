import React, { useState, useContext } from "react";
import "./input.style.css";
import TotalContext from "../context/total.context";
import { Add, Minus } from "./images/icons.component";
import { calculateRowTotal, parseQuantity } from "../utils/quantity";

const Input = ({ name, price, index }) => {
  const [value, setValue] = useState(0);
  const { addNumber } = useContext(TotalContext);

  const unitPrice = Number(price) || 0;
  const total = calculateRowTotal(value, unitPrice);

  const updateValue = (nextValue) => {
    const quantity = parseQuantity(nextValue);
    setValue(quantity);
    addNumber(calculateRowTotal(quantity, unitPrice), index);
  };

  const plus = () => updateValue(value + 1);

  const minus = () => updateValue(Math.max(0, value - 1));

  const handleChange = (e) => {
    e.preventDefault();
    updateValue(e.target.value);
  };

  React.useEffect(() => {
    addNumber(0, index);
  }, []);

  return (
    <React.Fragment>
      <div className="input-container">
        <div className="input-label-container">
          <p className="input-label" id="label">
            {name}
            <span className="price">{price}</span>
          </p>
        </div>

        <button type="button" onClick={() => plus()} className="input-icon">
          {Add}
        </button>
        <input
          className="input"
          type="number"
          min={0}
          value={value}
          onChange={(e) => handleChange(e)}
        />
        <button type="button" onClick={() => minus()} className="input-icon">
          {Minus}
        </button>
        <div className="display-result">
          <p>
            {total.toFixed(1)} <span className="currency">TL</span>
          </p>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Input;
