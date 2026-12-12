// Retail analytics - run with mongosh connected to Atlas
const retail = db.getSiblingDB("RetailDB");

// Query 20: Group business KPIs
print("Query 20: Group business KPIs");
retail.transactions.aggregate([{$facet:{FinancialPerformance:[{$group:{_id:null,GrossRevenue:{$sum:{$cond:[{$eq:["$TransactionType","Sale"]},"$Revenue",0]}},ReturnValue:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Revenue"},0]}}}},{$project:{_id:0,GrossRevenue:{$round:["$GrossRevenue",2]},ReturnValue:{$round:["$ReturnValue",2]},NetRevenue:{$round:[{$subtract:["$GrossRevenue","$ReturnValue"]},2]}}}],BusinessPerformance:[{$match:{TransactionType:"Sale"}},{$group:{_id:null,Orders:{$addToSet:"$InvoiceNo"},Customers:{$addToSet:"$CustomerID"},Products:{$addToSet:"$StockCode"},Countries:{$addToSet:"$Country"},TotalUnitsSold:{$sum:"$Quantity"},Revenue:{$sum:"$Revenue"}}},{$project:{_id:0,TotalOrders:{$size:"$Orders"},TotalCustomers:{$size:{$setDifference:["$Customers",[null]]}},TotalProducts:{$size:"$Products"},TotalMarkets:{$size:{$setDifference:["$Countries",["Unspecified",null,""]]}},TotalUnitsSold:1,AverageOrderValue:{$round:[{$divide:["$Revenue",{$size:"$Orders"}]},2]}}}]}}]).forEach(printjson);
