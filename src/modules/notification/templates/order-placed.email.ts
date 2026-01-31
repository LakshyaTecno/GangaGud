export const orderPlacedEmailTemplate = (data: {
  orderId: string;
  amount: number;
}) => `
Hi,
Your order ${data.orderId} has been placed successfully.
Amount: ₹${data.amount}
`;
