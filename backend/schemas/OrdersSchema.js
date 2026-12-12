const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    name: { type: String, required: true, uppercase: true, trim: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0.01 },
    mode: { type: String, required: true, enum: ["BUY", "SELL"] },
    product: { type: String, default: "CNC", enum: ["CNC", "MIS"] },
    orderType: { type: String, default: "LIMIT", enum: ["MARKET", "LIMIT"] },
    status: {
      type: String,
      default: "EXECUTED",
      enum: ["EXECUTED", "OPEN", "CANCELLED"],
    },
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };
