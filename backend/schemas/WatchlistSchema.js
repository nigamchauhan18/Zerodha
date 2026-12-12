const { Schema } = require("mongoose");

const WatchlistSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    name: { type: String, required: true, uppercase: true, trim: true },
    exchange: { type: String, default: "NSE" },
    price: { type: Number, required: true, min: 0 },
    percent: { type: String, default: "0.00%" },
    isDown: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = { WatchlistSchema };
