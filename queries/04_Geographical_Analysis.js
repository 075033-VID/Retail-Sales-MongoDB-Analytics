// Retail analytics - run with mongosh connected to Atlas
const retail = db.getSiblingDB("RetailDB");

// Query 15: Top countries
print("Query 15: Top countries");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:"$Country",TotalRevenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"},Customers:{$addToSet:"$CustomerID"}}},{$project:{_id:0,Country:"$_id",TotalRevenue:{$round:["$TotalRevenue",2]},TotalQuantity:1,TotalOrders:{$size:"$Orders"},TotalCustomers:{$size:{$setDifference:["$Customers",[null]]}}}},{$sort:{TotalRevenue:-1,Country:1}},{$limit:10}]).forEach(printjson);

// Query 16: Domestic vs international
print("Query 16: Domestic vs international");
retail.transactions.aggregate([{$match:{TransactionType:"Sale"}},{$group:{_id:{$cond:[{$eq:["$Country","United Kingdom"]},"Domestic",{$cond:[{$in:["$Country",["Unspecified",null,""]]},"Unknown","International"]}]},Revenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"}}},{$setWindowFields:{output:{OverallRevenue:{$sum:"$Revenue",window:{documents:["unbounded","unbounded"]}}}}},{$project:{_id:0,Market:"$_id",TotalRevenue:{$round:["$Revenue",2]},TotalQuantity:1,TotalOrders:{$size:"$Orders"},RevenueContribution:{$round:[{$multiply:[{$divide:["$Revenue","$OverallRevenue"]},100]},2]}}},{$sort:{TotalRevenue:-1}}]).forEach(printjson);

// Query 17: Country return rates
print("Query 17: Country return rates");
retail.transactions.aggregate([{$match:{TransactionType:{$in:["Sale","Return"]}}},{$group:{_id:"$Country",UnitsSold:{$sum:{$cond:[{$eq:["$TransactionType","Sale"]},"$Quantity",0]}},UnitsReturned:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Quantity"},0]}},GrossRevenue:{$sum:{$cond:[{$eq:["$TransactionType","Sale"]},"$Revenue",0]}},ReturnValue:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Revenue"},0]}}}},{$match:{UnitsSold:{$gte:100}}},{$project:{_id:0,Country:"$_id",UnitsSold:1,UnitsReturned:1,GrossRevenue:{$round:["$GrossRevenue",2]},ReturnValue:{$round:["$ReturnValue",2]},ReturnRate:{$round:[{$multiply:[{$divide:["$UnitsReturned","$UnitsSold"]},100]},2]}}},{$sort:{ReturnRate:-1,Country:1}},{$limit:10}]).forEach(printjson);

// Query 18: Monthly returns
print("Query 18: Monthly returns");
retail.transactions.aggregate([{$match:{TransactionType:{$in:["Sale","Return"]}}},{$group:{_id:"$Month",GrossRevenue:{$sum:{$cond:[{$eq:["$TransactionType","Sale"]},"$Revenue",0]}},ReturnValue:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Revenue"},0]}},UnitsReturned:{$sum:{$cond:[{$eq:["$TransactionType","Return"]},{$abs:"$Quantity"},0]}}}},{$project:{_id:0,Month:"$_id",GrossRevenue:{$round:["$GrossRevenue",2]},ReturnValue:{$round:["$ReturnValue",2]},UnitsReturned:1,NetRevenue:{$round:[{$subtract:["$GrossRevenue","$ReturnValue"]},2]},ReturnRate:{$cond:[{$gt:["$GrossRevenue",0]},{$round:[{$multiply:[{$divide:["$ReturnValue","$GrossRevenue"]},100]},2]},null]}}},{$sort:{Month:1}}]).forEach(printjson);

// Query 19: International opportunities
print("Query 19: International opportunities");
retail.transactions.aggregate([{$match:{TransactionType:"Sale",Country:{$nin:["United Kingdom","Unspecified",null,""]}}},{$group:{_id:"$Country",TotalRevenue:{$sum:"$Revenue"},TotalQuantity:{$sum:"$Quantity"},Orders:{$addToSet:"$InvoiceNo"},Customers:{$addToSet:"$CustomerID"}}},{$addFields:{TotalOrders:{$size:"$Orders"},TotalCustomers:{$size:{$setDifference:["$Customers",[null]]}}}},{$project:{_id:0,Country:"$_id",TotalRevenue:{$round:["$TotalRevenue",2]},TotalQuantity:1,TotalOrders:1,TotalCustomers:1,AverageOrderValue:{$round:[{$divide:["$TotalRevenue","$TotalOrders"]},2]}}},{$sort:{TotalRevenue:-1,Country:1}},{$limit:10}]).forEach(printjson);
