const { Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
      default: "",
    },
    clientId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    funds: {
      availableMargin: { type: Number, default: 100000 },
      usedMargin: { type: Number, default: 0 },
      openingBalance: { type: Number, default: 100000 },
      payin: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = { UserSchema };
