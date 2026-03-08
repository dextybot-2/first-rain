export const formatPrice = (price) => {
  return `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const convertToRupee = (dollarPrice) => {
  const exchangeRate = 83;
  return dollarPrice * exchangeRate;
};
