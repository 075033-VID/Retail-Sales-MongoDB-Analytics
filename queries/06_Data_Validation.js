// Retail analytics - run with mongosh connected to Atlas
const retail = db.getSiblingDB("RetailDB");

// Query 21: Revenue reconciliation
print("Query 21: Revenue reconciliation");
retail.transactions.aggregate([{$group:{_id:"$TransactionType",TotalRecords:{$sum:1},TotalQuantity:{$sum:"$Quantity"},StoredRevenue:{$sum:"$Revenue"},CalculatedRevenue:{$sum:{$multiply:["$Quantity","$UnitPrice"]}},RevenueMismatchRecords:{$sum:{$cond:[{$gt:[{$abs:{$subtract:["$Revenue",{$multiply:["$Quantity","$UnitPrice"]}]}},0.000001]},1,0]}}}},{$project:{_id:0,TransactionType:"$_id",TotalRecords:1,TotalQuantity:1,StoredRevenue:{$round:["$StoredRevenue",2]},CalculatedRevenue:{$round:["$CalculatedRevenue",2]},RevenueDifference:{$round:[{$subtract:["$StoredRevenue","$CalculatedRevenue"]},2]},RevenueMismatchRecords:1}},{$sort:{TransactionType:1}}]).forEach(printjson);
