import React, { useContext } from "react";
import { render, fireEvent } from "@testing-library/react";
import Input from "./components/input.component";
import TotalContext from "./context/total.context";
import TotalProvider from "./context/total.provider";
import { calculateRowTotal, parseQuantity, sumTotal } from "./utils/quantity";

const renderInput = ({ addNumber = jest.fn(), price = 100, index = 0 } = {}) => {
  const utils = render(
    <TotalContext.Provider value={{ addNumber }}>
      <Input name="Gram Altın" price={price} index={index} />
    </TotalContext.Provider>
  );
  return { ...utils, addNumber };
};

test("parseQuantity and totals handle numeric input safely", () => {
  expect(parseQuantity("2")).toBe(2);
  expect(parseQuantity("-3")).toBe(0);
  expect(parseQuantity("")).toBe(0);
  expect(parseQuantity("abc")).toBe(0);
  expect(calculateRowTotal("2", "100")).toBe(200);
  expect(sumTotal([10, "20", undefined, NaN])).toBe(30);
});

test("increment after typing keeps the value numeric", () => {
  const { container, addNumber } = renderInput();
  const input = container.querySelector("input");
  const buttons = container.querySelectorAll("button");
  addNumber.mockClear();

  fireEvent.change(input, { target: { value: "2" } });
  expect(input.value).toBe("2");
  expect(addNumber).toHaveBeenLastCalledWith(200, 0);

  fireEvent.click(buttons[0]); // plus
  expect(input.value).toBe("3");
  expect(addNumber).toHaveBeenLastCalledWith(300, 0);
  expect(container.textContent).toContain("300.0");
});

test("decrement and invalid input never produce negative values", () => {
  const { container, addNumber } = renderInput();
  const input = container.querySelector("input");
  const buttons = container.querySelectorAll("button");
  addNumber.mockClear();

  fireEvent.change(input, { target: { value: "1" } });
  fireEvent.click(buttons[1]); // minus
  expect(input.value).toBe("0");
  expect(addNumber).toHaveBeenLastCalledWith(0, 0);

  fireEvent.click(buttons[1]); // minus at zero
  expect(input.value).toBe("0");

  fireEvent.change(input, { target: { value: "-5" } });
  expect(input.value).toBe("0");
});

test("total price sums all inputs correctly", () => {
  const Result = () => {
    const { getTotalPrice } = useContext(TotalContext);
    return <span data-testid="total">{getTotalPrice()}</span>;
  };

  const { container, getByTestId } = render(
    <TotalProvider>
      <Input name="Gram Altın" price={100} index={0} />
      <Input name="Çeyrek Altın" price={200} index={1} />
      <Result />
    </TotalProvider>
  );

  const inputs = container.querySelectorAll("input");
  fireEvent.change(inputs[0], { target: { value: "2" } });
  fireEvent.change(inputs[1], { target: { value: "3" } });

  expect(getByTestId("total").textContent).toBe("800.00");
});
