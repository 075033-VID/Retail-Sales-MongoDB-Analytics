# Business Insights and Recommendations

## 1. Executive Summary

The project analyses 536,641 cleaned retail transaction
records using MongoDB Atlas to identify sales patterns,
customer behaviour, product performance, geographical
opportunities and return-related risks.

## 2. Key Performance Indicators

| KPI | Value |
|---|---:|
| Total Cleaned Records | 536,641 |
| Gross Revenue | GBP 10,642,110.80 |
| Net Revenue | GBP 9,748,131.07 |
| Total Orders | 19,960 |
| Average Order Value | GBP 533.17 |
| Unique Purchasing Customers | 4,338 |
| Total Units Sold | 5,572,420 |
| Returned Units | 275,560 |
| Return Value | GBP 893,979.73 |
| Revenue Return Rate | 8.40% |
| Quantity Return Rate | 4.95% |

Net revenue excludes adjustment transactions.

## 3. Sales Performance Insights

- November 2011 recorded the highest monthly sales,
  approximately GBP 1.50 million.
- February 2011 recorded the lowest revenue among
  complete months.
- Sales increased significantly from September
  to November 2011.
- December 2011 contains only nine days of data.

### Recommendations

- Prepare inventory before peak demand periods.
- Introduce promotional campaigns during slower months.
- Increase average order value through product bundles.
- Use monthly sales trends for demand forecasting.

## 4. Customer Behaviour Insights

- The business has 4,338 identified purchasing customers.
- Repeat customers represent a substantial customer group.
- RFM analysis identifies Champions, Loyal Customers,
  Potential Loyalists, Regular Customers and At Risk
  customers.
- At Risk customers represent the largest RFM segment
  in the dashboard.

### Recommendations

- Introduce customer loyalty programmes.
- Provide personalised offers to high-value customers.
- Launch reactivation campaigns for At Risk customers.
- Encourage second purchases from one-time customers.

## 5. Product Performance Insights

- Revenue contribution varies across product codes.
- ABC classification supports inventory prioritisation.
- Several product codes have relatively high return rates.
- Non-merchandise codes should be reviewed separately
  before making inventory decisions.

### Recommendations

- Prioritise high-revenue merchandise in Category A.
- Maintain appropriate stock levels for Category B.
- Review slow-moving Category C products.
- Investigate products with high return rates.

## 6. Geographical Insights

- The United Kingdom is the dominant revenue market.
- The Netherlands, Ireland and Germany are among
  the leading international markets.
- Domestic market concentration creates dependency risk.

### Recommendations

- Strengthen the existing domestic customer base.
- Evaluate international expansion opportunities.
- Develop country-specific marketing strategies.
- Assess logistics costs before entering new markets.

## 7. Returns Analysis

- Total return value is approximately GBP 893,980.
- Returns represent 8.40% of gross sales revenue.
- December 2011 shows a significant return-value spike,
  despite containing only nine days of data.

### Recommendations

- Investigate unusually high return transactions.
- Improve product quality and packaging.
- Provide accurate product descriptions.
- Monitor product-level and country-level return rates.

## 8. Group Business Recommendations

1. Improve revenue through demand-based planning.
2. Increase retention through customer segmentation.
3. Optimise inventory using ABC classification.
4. Evaluate profitable international markets.
5. Reduce returns through quality improvement.
6. Monitor business KPIs using MongoDB Atlas Charts.

## 9. Limitations

- The dataset represents historical transactions.
- Missing customer IDs are excluded from customer analysis.
- Exact duplicate records were removed during cleaning.
- Product costs and profit margins are unavailable.
- Return reasons and inventory levels are unavailable.
- RFM and ABC classifications use analytical thresholds.
- Repeat purchasing is a proxy for customer loyalty.
- Dataset source acceptance requires faculty confirmation.

## 10. Conclusion

MongoDB Atlas provides a flexible platform for analysing
large retail datasets. Aggregation pipelines and interactive
dashboards support evidence-based decisions in sales,
customer management, product planning and market expansion.
