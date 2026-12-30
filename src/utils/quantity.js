export const parseQuantity = (value) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
};

export const calculateRowTotal = (quantity, price) => {
  const unitPrice = Number(price);
  return parseQuantity(quantity) * (Number.isFinite(unitPrice) ? unitPrice : 0);
};

export const sumTotal = (values) =>
  values.reduce((total, value) => {
    const number = Number(value);
    return total + (Number.isFinite(number) ? number : 0);
  }, 0);
