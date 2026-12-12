const express = require("express");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { WatchlistModel } = require("../model/WatchlistModel");
const { requireAuth } = require("../middleware/authMiddleware");

const router = express.Router();

// All trading routes require authentication
router.use(requireAuth);

// GET /allHoldings or /api/holdings
router.get(["/allHoldings", "/api/holdings"], async (req, res) => {
  try {
    const holdings = await HoldingsModel.find({ userId: req.user._id }).sort({
      name: 1,
    });
    return res.json(holdings);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch holdings." });
  }
});

// GET /allPositions or /api/positions
router.get(["/allPositions", "/api/positions"], async (req, res) => {
  try {
    const positions = await PositionsModel.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    return res.json(positions);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch positions." });
  }
});

// GET /allOrders or /api/orders
router.get(["/allOrders", "/api/orders"], async (req, res) => {
  try {
    const orders = await OrdersModel.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch orders." });
  }
});

// POST /newOrder or /api/orders
router.post(["/newOrder", "/api/orders"], async (req, res) => {
  try {
    const symbol = (req.body.name || "").trim().toUpperCase();
    const qty = Number(req.body.qty);
    const price = Number(req.body.price);
    const mode = (req.body.mode || "BUY").toUpperCase();
    const product = (req.body.product || "CNC").toUpperCase();
    const orderType = (req.body.orderType || "LIMIT").toUpperCase();

    if (!symbol) {
      return res.status(400).json({ message: "Instrument symbol is required." });
    }
    if (!Number.isInteger(qty) || qty <= 0) {
      return res
        .status(400)
        .json({ message: "Quantity must be a positive whole number." });
    }
    if (!Number.isFinite(price) || price <= 0) {
      return res
        .status(400)
        .json({ message: "Price must be greater than zero." });
    }
    if (!["BUY", "SELL"].includes(mode)) {
      return res.status(400).json({ message: "Mode must be BUY or SELL." });
    }
    if (!["CNC", "MIS"].includes(product)) {
      return res.status(400).json({ message: "Product must be CNC or MIS." });
    }

    const orderValue = Number((qty * price).toFixed(2));
    const user = req.user;

    if (mode === "BUY") {
      if (user.funds.availableMargin < orderValue) {
        return res.status(400).json({
          message: `Insufficient margin. Required ₹${orderValue.toLocaleString(
            "en-IN"
          )}, available ₹${user.funds.availableMargin.toLocaleString("en-IN")}.`,
        });
      }

      user.funds.availableMargin = Number(
        (user.funds.availableMargin - orderValue).toFixed(2)
      );
      user.funds.usedMargin = Number(
        (user.funds.usedMargin + orderValue).toFixed(2)
      );

      if (product === "CNC") {
        const existingHolding = await HoldingsModel.findOne({
          userId: user._id,
          name: symbol,
        });
        if (existingHolding) {
          const totalQty = existingHolding.qty + qty;
          const newAvg =
            (existingHolding.avg * existingHolding.qty + orderValue) / totalQty;
          existingHolding.qty = totalQty;
          existingHolding.avg = Number(newAvg.toFixed(2));
          existingHolding.price = price;
          const pct = ((price - existingHolding.avg) / existingHolding.avg) * 100;
          existingHolding.net = `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;
          await existingHolding.save();
        } else {
          await HoldingsModel.create({
            userId: user._id,
            name: symbol,
            qty,
            avg: price,
            price,
            net: "+0.00%",
            day: "+0.00%",
            isLoss: false,
          });
        }
      } else {
        const existingPosition = await PositionsModel.findOne({
          userId: user._id,
          name: symbol,
          product: "MIS",
        });
        if (existingPosition) {
          const totalQty = existingPosition.qty + qty;
          const newAvg =
            (existingPosition.avg * existingPosition.qty + orderValue) /
            totalQty;
          existingPosition.qty = totalQty;
          existingPosition.avg = Number(newAvg.toFixed(2));
          existingPosition.price = price;
          await existingPosition.save();
        } else {
          await PositionsModel.create({
            userId: user._id,
            product: "MIS",
            name: symbol,
            qty,
            avg: price,
            price,
            net: "+0.00%",
            day: "+0.00%",
            isLoss: false,
          });
        }
      }
    } else {
      // SELL order
      if (product === "CNC") {
        const existingHolding = await HoldingsModel.findOne({
          userId: user._id,
          name: symbol,
        });
        if (!existingHolding || existingHolding.qty < qty) {
          return res.status(400).json({
            message: `Insufficient holdings for ${symbol}. Available qty: ${
              existingHolding ? existingHolding.qty : 0
            }.`,
          });
        }
        existingHolding.qty -= qty;
        if (existingHolding.qty === 0) {
          await existingHolding.deleteOne();
        } else {
          existingHolding.price = price;
          await existingHolding.save();
        }
      } else {
        const existingPosition = await PositionsModel.findOne({
          userId: user._id,
          name: symbol,
        });
        if (!existingPosition || existingPosition.qty < qty) {
          return res.status(400).json({
            message: `Insufficient open position qty for ${symbol}. Available qty: ${
              existingPosition ? existingPosition.qty : 0
            }.`,
          });
        }
        existingPosition.qty -= qty;
        if (existingPosition.qty === 0) {
          await existingPosition.deleteOne();
        } else {
          existingPosition.price = price;
          await existingPosition.save();
        }
      }

      user.funds.availableMargin = Number(
        (user.funds.availableMargin + orderValue).toFixed(2)
      );
      user.funds.usedMargin = Math.max(
        0,
        Number((user.funds.usedMargin - orderValue).toFixed(2))
      );
    }

    await user.save();

    const newOrder = await OrdersModel.create({
      userId: user._id,
      name: symbol,
      qty,
      price,
      mode,
      product,
      orderType: ["MARKET", "LIMIT"].includes(orderType) ? orderType : "LIMIT",
      status: "EXECUTED",
    });

    return res.status(201).json({
      message: `${mode} order for ${qty} ${symbol} executed at ₹${price.toFixed(
        2
      )}.`,
      order: newOrder,
      funds: user.funds,
    });
  } catch (err) {
    console.error("Order error:", err);
    return res.status(500).json({ message: "Failed to place order." });
  }
});

// GET /api/funds
router.get("/api/funds", (req, res) => {
  return res.json({ funds: req.user.funds });
});

// POST /api/funds/add
router.post("/api/funds/add", async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 10000000) {
      return res
        .status(400)
        .json({ message: "Enter a valid amount between ₹1 and ₹1,00,00,000." });
    }
    req.user.funds.availableMargin = Number(
      (req.user.funds.availableMargin + amount).toFixed(2)
    );
    req.user.funds.payin = Number((req.user.funds.payin + amount).toFixed(2));
    await req.user.save();
    return res.json({
      message: `₹${amount.toLocaleString("en-IN")} added to your account.`,
      funds: req.user.funds,
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to add funds." });
  }
});

// POST /api/funds/withdraw
router.post("/api/funds/withdraw", async (req, res) => {
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Enter a valid withdrawal amount." });
    }
    if (amount > req.user.funds.availableMargin) {
      return res.status(400).json({
        message: `Insufficient withdrawable balance. Available: ₹${req.user.funds.availableMargin.toLocaleString(
          "en-IN"
        )}.`,
      });
    }
    req.user.funds.availableMargin = Number(
      (req.user.funds.availableMargin - amount).toFixed(2)
    );
    await req.user.save();
    return res.json({
      message: `₹${amount.toLocaleString("en-IN")} withdrawal initiated.`,
      funds: req.user.funds,
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to withdraw funds." });
  }
});

// GET /api/watchlist
router.get("/api/watchlist", async (req, res) => {
  try {
    const items = await WatchlistModel.find({ userId: req.user._id }).sort({
      createdAt: 1,
    });
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch watchlist." });
  }
});

// POST /api/watchlist
router.post("/api/watchlist", async (req, res) => {
  try {
    const name = (req.body.name || "").trim().toUpperCase();
    const exchange = (req.body.exchange || "NSE").trim().toUpperCase();
    const price = Number(req.body.price) || 500;
    const percent = req.body.percent || "+0.45%";
    const isDown = Boolean(req.body.isDown);

    if (!name) {
      return res.status(400).json({ message: "Stock symbol is required." });
    }

    const count = await WatchlistModel.countDocuments({ userId: req.user._id });
    if (count >= 50) {
      return res.status(400).json({ message: "Watchlist limit (50) reached." });
    }

    const exists = await WatchlistModel.findOne({ userId: req.user._id, name });
    if (exists) {
      return res.status(409).json({ message: `${name} is already in your watchlist.` });
    }

    const created = await WatchlistModel.create({
      userId: req.user._id,
      name,
      exchange,
      price,
      percent,
      isDown,
    });
    return res.status(201).json(created);
  } catch (err) {
    return res.status(500).json({ message: "Failed to add to watchlist." });
  }
});

// DELETE /api/watchlist/:id
router.delete("/api/watchlist/:id", async (req, res) => {
  try {
    await WatchlistModel.deleteOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    return res.json({ message: "Removed from watchlist." });
  } catch (err) {
    return res.status(500).json({ message: "Failed to remove item." });
  }
});

module.exports = router;
