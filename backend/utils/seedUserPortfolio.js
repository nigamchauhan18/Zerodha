const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { WatchlistModel } = require("../model/WatchlistModel");

const INITIAL_HOLDINGS = [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
    isLoss: false,
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
    isLoss: false,
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
    isLoss: false,
  },
  {
    name: "RELIANCE",
    qty: 1,
    avg: 2193.7,
    price: 2112.4,
    net: "-3.71%",
    day: "+1.44%",
    isLoss: false,
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 324.35,
    price: 430.2,
    net: "+32.63%",
    day: "-0.34%",
    isLoss: true,
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3041.7,
    price: 3194.8,
    net: "+5.03%",
    day: "-0.25%",
    isLoss: true,
  },
  {
    name: "WIPRO",
    qty: 4,
    avg: 489.3,
    price: 577.75,
    net: "+18.08%",
    day: "+0.32%",
    isLoss: false,
  },
];

const INITIAL_POSITIONS = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "-1.24%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "MIS",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3158.65,
    net: "+1.08%",
    day: "+1.08%",
    isLoss: false,
  },
];

const INITIAL_WATCHLIST = [
  { name: "INFY", exchange: "NSE", price: 1555.45, percent: "-1.60%", isDown: true },
  { name: "ONGC", exchange: "NSE", price: 116.8, percent: "-0.09%", isDown: true },
  { name: "TCS", exchange: "NSE", price: 3194.8, percent: "-0.25%", isDown: true },
  { name: "KPITTECH", exchange: "NSE", price: 266.45, percent: "+3.54%", isDown: false },
  { name: "QUICKHEAL", exchange: "BSE", price: 308.55, percent: "-0.15%", isDown: true },
  { name: "WIPRO", exchange: "NSE", price: 577.75, percent: "+0.32%", isDown: false },
  { name: "M&M", exchange: "NSE", price: 779.8, percent: "-0.01%", isDown: true },
  { name: "RELIANCE", exchange: "NSE", price: 2112.4, percent: "+1.44%", isDown: false },
  { name: "HDFCBANK", exchange: "NSE", price: 1522.35, percent: "+0.11%", isDown: false },
  { name: "SBIN", exchange: "NSE", price: 430.2, percent: "-0.34%", isDown: true },
];

/**
 * Seeds a newly created user's account with starter holdings, positions, and watchlist.
 */
async function seedUserPortfolio(userId) {
  await Promise.all([
    HoldingsModel.insertMany(
      INITIAL_HOLDINGS.map((item) => ({ ...item, userId }))
    ),
    PositionsModel.insertMany(
      INITIAL_POSITIONS.map((item) => ({ ...item, userId }))
    ),
    WatchlistModel.insertMany(
      INITIAL_WATCHLIST.map((item) => ({ ...item, userId }))
    ),
  ]);
}

module.exports = { seedUserPortfolio, INITIAL_WATCHLIST };
