
# Retail Sales and Customer Behaviour Analytics Using MongoDB Atlas

## Group 2 | Big Data Management and Analytics

**Batch:** BDA 07 (2026–2028)  
**Faculty:** Prof. Aditya Dua

---

## 1. Project Overview

This project analyses real-world retail transactions using MongoDB Atlas to identify sales trends, customer purchasing behaviour, product performance, geographical opportunities and product return patterns.

The project converts transactional data into actionable business insights through MongoDB aggregation pipelines and an interactive business intelligence dashboard.

## 2. Group Members

| S.No. | Student Name | Roll Number | Proposed Analysis Area |
|---|---|---|---|
| 1 | Vidit Garg | 075033 | Sales Performance Analysis |
| 2 | Swastika Sarkar | 075047 | Customer Behaviour Analysis |
| 3 | Soumarup Ghosh | 075045 | Product Performance Analysis |
| 4 | Ritishka Tokas | 075037 | Geographical Analysis |
| 5 | Ananya Saxena | 075007 | Returns and Refund Analysis |

All members share responsibility for the integrated group business problem. Individual contributions should reflect the actual work completed by each member.

## 3. Project Objectives

- Analyse retail sales and revenue performance.
- Identify loyal and high-value customers.
- Understand customer purchasing behaviour.
- Identify high-performing and low-performing products.
- Evaluate domestic and international markets.
- Analyse product returns and their financial impact.
- Develop actionable business recommendations.
- Build an interactive MongoDB Atlas dashboard.

## 4. Dataset Information

| Parameter | Details |
|---|---|
| Dataset | Online Retail |
| Source | UCI Machine Learning Repository |
| Original Records | 541,909 |
| Cleaned Records | 536,641 |
| Duplicate Records Removed | 5,268 |
| Start Date | 1 December 2010 |
| End Date | 9 December 2011 |
| Currency | GBP |
| Dataset Type | Real-world retail transactions |
| License | CC BY 4.0 |

Original dataset:
https://archive.ics.uci.edu/dataset/352/online+retail

The dataset contains historical transactions from a UK-based online retailer.

## 5. Technologies Used

- MongoDB Atlas
- MongoDB Compass
- MongoDB Aggregation Framework
- MongoDB Atlas Charts
- Python
- JSON
- GitHub
- Microsoft Word
- Microsoft PowerPoint

## 6. Database Configuration

| Component | Name |
|---|---|
| Atlas Project | Retail_Analytics_Project |
| Cluster | RetailCluster |
| Database | RetailDB |
| Collection | transactions |
| Documents | 536,641 |

The project uses a document-oriented data model, where each document represents an individual transaction line.

## 7. Data Cleaning and Preparation

- Removed exact duplicate records.
- Standardised field names and data types.
- Retained missing customer IDs for overall sales analysis.
- Excluded unidentified customers from customer-specific analysis.
- Handled missing product descriptions.
- Classified transactions into Sale, Return and Adjustment.
- Calculated transaction revenue.
- Created Month and Year fields for time-series analysis.

### Derived Fields

| Field | Purpose |
|---|---|
| Revenue | Quantity multiplied by UnitPrice |
| Month | Monthly trend analysis |
| Year | Annual analysis |
| HasCustomerID | Identifies known customers |
| TransactionType | Classifies transaction activity |

## 8. Individual Business Problems

### Sales Performance Analysis

How can the retailer improve revenue performance by understanding sales trends, order volumes and average order value?

### Customer Behaviour Analysis

How can the retailer identify loyal, high-value and at-risk customers to improve customer engagement and repeat purchases?

### Product Performance Analysis

Which products contribute most to revenue, and how can product prioritisation improve business performance?

### Geographical Analysis

Which geographical markets contribute most to revenue, and where should the retailer explore international expansion?

### Returns and Refund Analysis

Which products and markets experience higher return rates, and how can the retailer reduce return-related revenue losses?

## 9. Integrated Group Business Problem

How can the retailer improve overall business performance by integrating sales, customer behaviour, product performance, geographical opportunities and return analysis?

The integrated analysis supports data-driven decisions related to revenue growth, customer engagement, product planning, market expansion and return reduction.

## 10. Key Business Metrics

| Metric | Result |
|---|---:|
| Cleaned Transaction Records | 536,641 |
| Sales Transaction Lines | 524,878 |
| Return Transaction Lines | 9,251 |
| Adjustment Records | 2,512 |
| Gross Sales Revenue | GBP 10,642,110.80 |
| Return Value | GBP 893,979.73 |
| Net Sales Revenue | GBP 9,748,131.07 |
| Unique Sales Orders | 19,960 |
| Average Order Value | GBP 533.17 |
| Identified Purchasing Customers | 4,338 |
| Repeat Customers | 2,845 |
| One-Time Customers | 1,493 |
| Repeat Purchase Rate | 65.58% |
| Revenue Return Rate | 8.40% |
| Units Sold | 5,572,420 |
| Units Returned | 275,560 |
| Quantity Return Rate | 4.95% |

Net sales revenue is calculated as gross sales revenue minus return value, excluding adjustment transactions.

Average order value is based on gross sales revenue divided by unique sales invoices.

## 11. Analytical Techniques

The project uses 21 MongoDB aggregation analyses covering:

- Revenue and sales performance
- Average order value
- Monthly sales trends
- Customer purchase frequency
- Customer loyalty
- RFM customer segmentation
- Customer revenue concentration
- Product revenue and quantity analysis
- ABC product classification
- Product return rates
- Country-wise revenue
- Domestic and international sales
- Monthly return trends
- Integrated business performance
- Data validation and reconciliation

## 12. Interactive Dashboard

The MongoDB Atlas dashboard contains 15 visualisations:

1. Gross Sales Revenue
2. Net Sales Revenue
3. Total Orders
4. Average Order Value
5. Monthly Sales Trend
6. Unique Customers
7. Repeat vs One-Time Customers
8. Top 10 Loyal Customers
9. RFM Customer Segmentation
10. Top 10 Products by Revenue
11. ABC Product Classification
12. Top 10 Products by Return Rate
13. Top 10 Countries by Revenue
14. Domestic vs International Sales
15. Monthly Return Trends

### Live Dashboard

[Open Interactive MongoDB Atlas Dashboard](https://charts.mongodb.com/charts-retail_analytics_project-scrfysa/public/dashboards/331cc18b-400f-4d73-a448-10a6212cd75c)

The dashboard is publicly accessible without requiring a MongoDB login.

## 13. Key Business Findings

- Gross sales revenue exceeds GBP 10.64 million.
- November 2011 recorded the highest monthly sales revenue.
- Approximately 65.58% of identified purchasing customers made repeat purchases.
- The At Risk segment contains 1,463 customers.
- Champions represent 545 high-value customers under the selected RFM rules.
- Approximately 20.45% of sales product codes contribute nearly 80% of gross revenue.
- The United Kingdom is the dominant revenue-generating market.
- Product returns reduce gross sales revenue by approximately 8.40%.
- December 2011 shows unusually high return value despite being a partial month.

## 14. Strategic Recommendations

### Sales Growth

- Plan promotional campaigns around historically strong sales periods.
- Use monthly sales trends to support demand planning.
- Monitor average order value and sales performance.

### Customer Engagement

- Develop loyalty programmes for frequent customers.
- Create personalised offers for high-value customers.
- Design reactivation campaigns for at-risk customers.
- Encourage one-time customers to make repeat purchases.

### Product Strategy

- Prioritise high-revenue merchandise using ABC analysis.
- Review low-performing products.
- Investigate products with unusually high return rates.
- Separate non-merchandise codes before inventory decisions.

### Market Expansion

- Strengthen the existing domestic market.
- Evaluate high-performing international markets.
- Assess logistics, costs and customer demand before expansion.

### Return Reduction

- Investigate frequently returned products.
- Improve product descriptions and quality controls.
- Monitor monthly return trends.
- Investigate unusual return transactions.

## 15. Data Validation

| Validation Parameter | Result |
|---|---:|
| Original Records | 541,909 |
| Duplicate Records Removed | 5,268 |
| Final Records | 536,641 |
| Sale Records | 524,878 |
| Return Records | 9,251 |
| Adjustment Records | 2,512 |
| Revenue Calculation Mismatches | 0 |

Revenue calculations were reconciled against Quantity multiplied by UnitPrice.

Transaction classification counts reconcile with the final cleaned dataset.

## 16. Repository Structure

    Retail-Sales-MongoDB-Analytics/
    |
    |-- dashboard/
    |   |-- README.md
    |   |-- Retail_Analytics_Dashboard.pdf
    |
    |-- dataset/
    |   |-- dataset_source.md
    |   |-- retail_cleaning_log.csv
    |   |-- retail_data_dictionary.csv
    |   |-- retail_mongodb.zip
    |
    |-- queries/
    |   |-- 01_Sales_Performance.js
    |   |-- 02_Customer_Behaviour.js
    |   |-- 03_Product_Performance.js
    |   |-- 04_Geographical_Analysis.js
    |   |-- 05_Group_Analysis.js
    |   |-- 06_Data_Validation.js
    |
    |-- reports/
    |   |-- business_insights.md
    |   |-- Group_2_Retail_Analytics_Report_V2.docx
    |   |-- Group_2_Retail_Analytics_Report_V2.pdf
    |   |-- Group_2_Retail_Sales_and_Customer_Behaviour_Analytics.pptx
    |
    |-- README.md

## 17. How to Reproduce the Project

### Step 1: Clone the Repository

    git clone https://github.com/075033-VID/Retail-Sales-MongoDB-Analytics.git

### Step 2: Prepare MongoDB

- Create a MongoDB Atlas account.
- Create a cluster and database user.
- Configure authorised network access.
- Connect the cluster using MongoDB Compass.

### Step 3: Create the Database

Create the following database and collection:

- Database: RetailDB
- Collection: transactions

### Step 4: Import the Dataset

- Open the dataset folder.
- Extract retail_mongodb.zip.
- Import the extracted JSON file into the transactions collection.
- Ensure InvoiceDate is imported as a BSON Date.
- Verify numeric fields and customer ID data types.

### Step 5: Validate the Dataset

Run the following command in mongosh:

    use RetailDB

    db.transactions.countDocuments()

Expected result:

    536641

### Step 6: Execute Aggregation Queries

- Open the queries folder.
- Open the required JavaScript file.
- Execute the MongoDB aggregation commands using mongosh.
- Compare the results with the documented business metrics.

### Step 7: Explore the Dashboard

Open the public dashboard link to explore the existing visualisations.

To create an independent dashboard, configure MongoDB Atlas Charts using the imported transactions collection and reproduce the relevant aggregation logic.

## 18. Project Deliverables

- [Dataset and Documentation](dataset/)
- [MongoDB Aggregation Queries](queries/)
- [Dashboard Documentation](dashboard/)
- [Business Insights](reports/business_insights.md)
- [Final Word Report](reports/Group_2_Retail_Analytics_Report_V2.docx)
- [Final PDF Report](reports/Group_2_Retail_Analytics_Report_V2.pdf)
- [Final Presentation](reports/Group_2_Retail_Sales_and_Customer_Behaviour_Analytics.pptx)
- [Live Interactive Dashboard](https://charts.mongodb.com/charts-retail_analytics_project-scrfysa/public/dashboards/331cc18b-400f-4d73-a448-10a6212cd75c)

## 19. Project Limitations

- The dataset represents one historical online retail business.
- Missing customer IDs limit customer-level analysis.
- Exact duplicate removal may exclude legitimate identical transaction lines.
- December 2011 contains only partial-month data.
- RFM segmentation uses project-defined business thresholds.
- Repeat purchase rate is a historical purchasing indicator, not a direct measure of customer retention.
- Some stock codes represent non-merchandise transactions.
- Profit margins cannot be calculated without product cost information.
- Inventory replenishment requirements cannot be determined precisely without inventory and lead-time data.
- Return transactions are not individually matched to their original sales invoices.
- Historical patterns do not guarantee future performance.

## 20. Project Status

- [x] Dataset collection
- [x] Data cleaning and preparation
- [x] MongoDB Atlas configuration
- [x] Dataset import
- [x] Aggregation analysis
- [x] Data validation and reconciliation
- [x] Business insights and recommendations
- [x] Interactive dashboard development
- [x] Report preparation
- [x] Presentation preparation
- [x] GitHub repository documentation
- [ ] Final submission verification

## 21. Conclusion

This project demonstrates how MongoDB Atlas can transform large-scale retail transaction data into meaningful business intelligence.

By integrating sales performance, customer behaviour, product classification, geographical analysis and return trends, the project provides a comprehensive framework for data-driven retail decision-making.

---

**Developed by Group 2 | BDA 07 (2026–2028)**

**Academic Project | Big Data Management and Analytics**
