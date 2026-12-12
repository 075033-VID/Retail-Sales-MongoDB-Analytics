// Student 1 - Sales Performance Analysis
// Database: RetailDB
// Collection: transactions

db = db.getSiblingDB("RetailDB");

// Query 01 - Gross Sales Performance

db.transactions.aggregate([
  {$match: {TransactionType: "Sale"}},
  {$group: {
    _id: null,
    GrossRevenue: {$sum: "$Revenue"},
    TotalUnitsSold: {$sum: "$Quantity"},
    TotalSalesRecords: {$sum: 1}
  }}
]).forEach(printjson);

// Query 02 - Total Orders and AOV

db.transactions.aggregate([
  {$match: {TransactionType: "Sale"}},
  {$group: {
    _id: null,
    Orders: {$addToSet: "$InvoiceNo"},
    TotalRevenue: {$sum: "$Revenue"}
  }},
  {$project: {
    _id: 0,
    TotalOrders: {$size: "$Orders"},
    AverageOrderValue: {
      $round: [
        {$divide: [
          "$TotalRevenue",
          {$size: "$Orders"}
        ]}, 2
      ]
    }
  }}
]).forEach(printjson);

// Query 03 - Monthly Sales Trends

db.transactions.aggregate([
  {$match: {TransactionType: "Sale"}},
  {$group: {
    _id: "$Month",
    Revenue: {$sum: "$Revenue"},
    Orders: {$addToSet: "$InvoiceNo"}
  }},
  {$project: {
    _id: 0,
    Month: "$_id",
    Revenue: {$round: ["$Revenue", 2]},
    TotalOrders: {$size: "$Orders"}
  }},
  {$sort: {Month: 1}}
]).forEach(printjson);

// Query 04 - Net Revenue and Return Rate

db.transactions.aggregate([
  {$group: {
    _id: null,
    GrossRevenue: {
      $sum: {$cond: [
        {$eq: ["$TransactionType", "Sale"]},
        "$Revenue", 0
      ]}
    },
    ReturnValue: {
      $sum: {$cond: [
        {$eq: ["$TransactionType", "Return"]},
        {$abs: "$Revenue"}, 0
      ]}
    }
  }},
  {$project: {
    _id: 0,
    GrossRevenue: {$round: ["$GrossRevenue", 2]},
    ReturnValue: {$round: ["$ReturnValue", 2]},
    NetRevenue: {
      $round: [
        {$subtract: [
          "$GrossRevenue", "$ReturnValue"
        ]}, 2
      ]
    },
    ReturnRate: {
      $round: [
        {$multiply: [
          {$divide: [
            "$ReturnValue", "$GrossRevenue"
          ]}, 100
        ]}, 2
      ]
    }
  }}
]).forEach(printjson);
