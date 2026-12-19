# Bug Report — Incorrect Category Filtering

## Bug ID

BUG-001

## Affected Component

- File: inventory-utils.js
- Function: getAvailableCategoryProducts()

## Problem Description

The category-filtering function returned incorrect products
because it allowed products to qualify when only one of the
two required conditions was satisfied.

## Steps to Reproduce

1. Open inventory-utils.js.
2. Locate the getAvailableCategoryProducts() function.
3. Temporarily replace the logical AND operator (&&)
   with the logical OR operator (||).
4. From the full-stack directory, execute:

   ```bash
   node --test 04-portfolio-projects/02-inventory-intelligence-system/inventory.test.js
   ```

5. Observe the two failing category-filtering tests.
6. Restore the correct implementation after the experiment.

## Expected Behaviour

The application should return only products belonging to
the selected category with a stock quantity greater than zero.

Both conditions must be satisfied.

Expected products from the Accessories test dataset:

- Mouse
- Webcam

## Actual Behaviour

The defective implementation returned:

- Mouse
- Keyboard
- Laptop
- Webcam

Keyboard was incorrectly included despite having zero stock.
Laptop was incorrectly included despite belonging to the
Computers category.

## Root Cause

The logical OR operator (||) was used instead of the
logical AND operator (&&).

Defective condition:

```javascript
product.category === category || product.stock > 0;
```

This allowed products to qualify when only one condition
was satisfied.

## Resolution

The logical OR operator was replaced with the logical
AND operator to ensure both business requirements were met.

Corrected condition:

```javascript
product.category === category && product.stock > 0;
```

## Verification Results

| Implementation     | Total tests | Passed | Failed |
| ------------------ | ----------- | ------ | ------ |
| Defective (`\|\|`) | 10          | 8      | 2      |
| Corrected (`&&`)   | 10          | 10     | 0      |

The defective implementation caused two category-filtering
tests to fail while the remaining eight tests passed.

After correcting the logical operator, all ten tests passed.

## Business Impact

Incorrect inventory reports could cause customers to place
orders for unavailable products, resulting in delays,
cancellations and customer dissatisfaction.

Management could also make incorrect restocking decisions
based on misleading inventory information.

## Status

Resolved and verified through automated testing.

## Investigation Type

Controlled defect simulation conducted during guided
software engineering practice.
