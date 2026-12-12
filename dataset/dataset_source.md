# Dataset Information

## Original Dataset

| Parameter | Details |
|---|---|
| Dataset Name | Online Retail |
| Source | UCI Machine Learning Repository |
| DOI | 10.24432/C5BW33 |
| License | CC BY 4.0 |
| Original Records | 541,909 |
| Cleaned Records | 536,641 |
| Duplicates Removed | 5,268 |
| Currency | GBP |
| Start Date | 1 December 2010 |
| End Date | 9 December 2011 |
| Data Type | Real-world retail transactions |

Source URL: https://archive.ics.uci.edu/dataset/352/online+retail

## Cleaned Dataset Distribution

| Transaction Type | Records |
|---|---:|
| Sale | 524,878 |
| Return | 9,251 |
| Adjustment | 2,512 |
| **Total** | **536,641** |

## Database Details

| Parameter | Name |
|---|---|
| Cluster | RetailCluster |
| Database | RetailDB |
| Collection | transactions |

## Data Cleaning

- Removed 5,268 exact duplicate records.
- Standardised data types.
- Retained missing customer IDs for sales analysis.
- Excluded missing IDs from customer-specific analysis.
- Calculated revenue as Quantity multiplied by UnitPrice.
- Classified sales, returns and adjustments.

## Limitations

- Exact duplicate removal may exclude legitimate purchases.
- December 2011 contains partial-month data.
- Dataset source approval is pending confirmation.
