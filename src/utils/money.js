// utility function to convert amount in cents into dollars by fixing two decimal
export function formatMoney(amountCents) {
  return `${(amountCents / 100).toFixed(2)}`;
};

// sasa twende tuka-View the Amazon web clone