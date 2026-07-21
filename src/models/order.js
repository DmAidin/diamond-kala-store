import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    items: { type: [OrderItemSchema], required: true },
    totalPrice: { type: Number, required: true },
    // pending -> waiting for the customer to complete payment at the gateway
    // paid    -> gateway verified the payment
    // failed  -> gateway payment failed / was cancelled
    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    receiver: {
      fullName: String,
      phone: String,
      address: String,
    },
    payment: {
      authority: String, // ZarinPal Authority token for this transaction
      refId: String, // ZarinPal RefID, set once verified
    },
  },
  { timestamps: true }
);

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

export default Order;
