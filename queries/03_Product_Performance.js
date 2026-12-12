// Retail analytics - run with mongosh connected to Atlas
const retail = db.getSiblingDB("RetailDB");

// Query 10: Top products by revenue
print("Query 10: Top products by revenue");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:"$StockCode",ProductName:{$max:"$Description"},TotalRevenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"}}},{$project:{_id:0,ProductCode:"$_id",ProductName:1,TotalRevenue:{$round:["$TotalRevenue",2]},TotalQuantity:1,TotalOrders:{$size:"$Orders"}}},{$sort:{TotalRevenue:-1,ProductCode:1}},{$limit:10}]).forEach(printjson);

// Query 11: Top products by quantity
print("Query 11: Top products by quantity");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:"$StockCode",ProductName:{$max:"$Description"},TotalRevenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"}}},{$project:{_id:0,ProductCode:"$_id",ProductName:1,TotalRevenue:{$round:["$TotalRevenue",2]},TotalQuantity:1,TotalOrders:{$size:"$Orders"}}},{$sort:{TotalQuantity:-1,ProductCode:1}},{$limit:10}]).forEach(printjson);

// Query 12: Lowest selling products
print("Query 12: Lowest selling products");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:"$StockCode",ProductName:{$max:"$Description"},TotalRevenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"}}},{$project:{_id:0,ProductCode:"$_id",ProductName:1,TotalRevenue:{$round:["$TotalRevenue",2]},TotalQuantity:1,TotalOrders:{$size:"$Orders"}}},{$sort:{TotalQuantity:1,ProductCode:1}},{$limit:10}]).forEach(printjson);

// Query 13: Product return rates
print("Query 13: Product return rates");
retail.transactions.aggregate([{$match:{TransactionType:{$in:["Sale","Return"]}}},{$group:{_id:"$StockCode",ProductName:{$max:"$Description"},UnitsSold:{$sum:{$cond:[{$eq:["$TransactionType","Sale"]},"$Quantity",0]}},UnitsReturned:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Quantity"},0]}},ReturnValue:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Revenue"},0]}}}},{$match:{UnitsSold:{$gte:100},UnitsReturned:{$gt:0}}},{$project:{_id:0,ProductCode:"$_id",ProductName:1,UnitsSold:1,UnitsReturned:1,ReturnValue:{$round:["$ReturnValue",2]},ReturnRate:{$round:[{$multiply:[{$divide:["$UnitsReturned","$UnitsSold"]},100]},2]}}},{$sort:{ReturnRate:-1,ProductCode:1}},{$limit:10}]).forEach(printjson);

// Query 14: ABC classification
print("Query 14: ABC classification");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:"$StockCode",ProductRevenue:{$sum:"$Revenue"}}},{$setWindowFields:{sortBy:{ProductRevenue:-1,_id:1},output:{CumulativeRevenue:{$sum:"$ProductRevenue",window:{documents:["unbounded","current"]}},TotalRevenue:{$sum:"$ProductRevenue",window:{documents:["unbounded","unbounded"]}}}}},{$addFields:{CumulativePercentage:{$multiply:[{$divide:["$CumulativeRevenue","$TotalRevenue"]},100]}}},{$addFields:{Category:{$switch:{branches:[{case:{$lte:["$CumulativePercentage",80]},then:"A"},{case:{$lte:["$CumulativePercentage",95]},then:"B"}],default:"C"}}}},{$group:{_id:"$Category",TotalProducts:{$sum:1},CategoryRevenue:{$sum:"$ProductRevenue"},OverallRevenue:{$first:"$TotalRevenue"}}},{$project:{_id:0,Category:"$_id",TotalProducts:1,CategoryRevenue:{$round:["$CategoryRevenue",2]},RevenueContribution:{$round:[{$multiply:[{$divide:["$CategoryRevenue","$OverallRevenue"]},100]},2]}}},{$sort:{Category:1}}]).forEach(printjson);
