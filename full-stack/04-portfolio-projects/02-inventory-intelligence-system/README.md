# Inventory Intelligence System

**Client:** KayTech Store · **Language:** JavaScript

A JavaScript application that automates inventory reviews: finding available, low-stock and out-of-stock products, searching by ID, filtering by category, and producing formatted reports.

> Usage documentation is scheduled for Stage 6. See the [authoritative course progress record](../../PROGRESS.md) for the current checkpoint.

## 2026-12-19 checkpoint

The latest work covers defect investigation (4D.2) and professional bug reporting (4D.3). Swapping `&&` for `||` in the category filter, as a controlled experiment, made 2 of the 10 tests fail. Restoring `&&` brought the suite back to **10 of 10 passing**. The investigation is written up in [BUG-001](docs/bug-report-01-category-filter.md).

Running `node inventory.js` on the 10 sample products finds 4 low-stock products at a threshold of 5 and 3 available accessories. The data integrity check passes.

Stage 04 stands at **19/20**, with only 4D.4 (final regression verification) left to assess. The project total is 73/100. Much of the testing work was guided or assisted, so independent mastery of automated testing is still pending reassessment. See the [marks and next steps](../../PROGRESS.md#2026-12-19-stage-04-marks).

## Stage progress

| Stage | Marks | Status |
|---|---|---|
| 01 – Requirements analysis | 15 | ✅ Assessed, 14.5/15 — [requirements](docs/stage-01-requirements.js) |
| 02 – Application planning | 10 | ✅ Assessed, 9.5/10 — [planning record](docs/stage-02-application-planning.js) |
| 03 – Core implementation | 30 | ✅ Assessed, 30/30 — 3A 8/8, 3B 8/8, 3C 8/8, 3D 6/6 |
| 04 – Testing and debugging | 20 | 🟡 In progress, 19/20 so far — 4A 4/4, 4B 5/5, 4C 6/6, 4D 4/5 with 4D.4 (1 mark) not yet assessed |
| 05 – Code quality and refactoring | 10 | ⚪ Not started |
| 06 – GitHub documentation | 10 | ⚪ Not started |
| 07 – Technical defence | 5 | ⚪ Not started |

## Stage 03 progress

| Challenge | Focus | Status |
|---|---|---|
| 3A – Inventory Foundation | Product data, configuration, data snapshot, display all products, search by ID | ✅ Complete |
| 3B – Inventory Filtering | In-stock, out-of-stock, low-stock and available-by-category filters | ✅ Complete |
| 3C – Report Generation and Defensive Programming | Full inventory, low-stock and category availability reports | ✅ Complete |
| 3D – Application Integration and Data Integrity | Inventory summary and before/after data integrity check | ✅ Complete |

## Stage 04 progress

Work recorded from December 15 to 19, 2026.

| Challenge | Focus | Status |
|---|---|---|
| 4A – Test Design and Test Cases | Seven test cases (TC-001 to TC-007) covering positive, negative, boundary and edge-case tests, plus written answers on why failure cases matter and why expected results come first | ✅ Assessed, 4/4 |
| 4B – Boundary Values and Edge Cases | 4B.1: boundary-value table for low stock (TC-008 to TC-014). 4B.2: empty-inventory run, all nine checks matched. 4B.3: defect detection, answered in the course conversation | ✅ Assessed, 5/5. 4B.3 answers not saved in the test plan |
| 4C.1–4C.3 – Automated testing | 4C.1: first assertion with `node:assert/strict`. 4C.2: three low-stock boundary tests with the built-in `node:test` runner. 4C.3 (2026-12-16): low-stock rule moved into a reusable `isLowStock()` function that the app and the tests both use | ✅ Assessed, 4/4 |
| 4C.4 – Category filtering | 4C.4A extracted `getAvailableCategoryProducts()`. 4C.4B checks the complete Mouse and Webcam records, a category with no matches, an empty inventory and unchanged input records. | ✅ Assessed, 2/2. 4 tests passed |
| 4D.1 – Additional low-stock cases | At threshold 5, stock of −3 is excluded and stock of 1 qualifies. At threshold 0, stock of 1 is excluded. | ✅ Assessed, 1/1. 3 tests passed |
| 4D.2 – Defect investigation | Replaced `&&` with `\|\|` in `getAvailableCategoryProducts()` to see which tests catch the defect. The Accessories test and the no-match test failed. The other 8 passed. | ✅ Assessed, 2/2. 10 tests passed after the fix |
| 4D.3 – Professional bug reporting | [BUG-001](docs/bug-report-01-category-filter.md) records the steps to reproduce, expected and actual behaviour, root cause, resolution, verification and business impact. | ✅ Assessed, 1/1 |
| 4D.4 – Final regression verification | Last Stage 04 challenge | ⚪ Not yet assessed (1 mark) |

Testing concepts and notes are in [stage-04-testing-and-debugging.js](docs/stage-04-testing-and-debugging.js). Test cases and results are in the [test plan](docs/test-plan.md).

### Running the tests

From this folder, with Node.js 18 or later:

```bash
node --test inventory.test.js
```

Last verified on December 19, 2026 with Node.js v24.18.0. All 6 low-stock tests and 4 category tests passed, with no failures or skips.

The [tests](inventory.test.js) call the same functions from [inventory-utils.js](inventory-utils.js) as the app. This lets a change to either filter show up in the test results. The original three tests used their own copy of the low-stock condition, so they could pass even when the app filtered products incorrectly.

## Implemented so far

The application is in [inventory.js](inventory.js). Shared, testable functions are in [inventory-utils.js](inventory-utils.js).

- **Product data**: 10 product records, including deliberate edge cases for supplier data (missing, `null`, a `null` name and an empty name).
- **Configuration**: `searchId`, `lowStockThreshold` and `selectedCategory` kept as named constants in one section.
- **Data integrity check**: takes a `JSON.stringify()` snapshot of the products at the start and end of the script, compares them, and prints `PASSED` or `FAILED`.
- **Display all products**: one line per product, showing its ID, name and stock.
- **Search by ID**: uses `.find()` and handles the "not found" case.
- **Stock filters**: uses `.filter()` for in-stock (`stock > 0`), out-of-stock (`stock === 0`) and low-stock products. Low stock is decided by `isLowStock(stock, threshold)`, which returns `stock > 0 && stock <= threshold`.
- **Category filter**: `getAvailableCategoryProducts(products, category)` returns matching products with stock above zero. The app displays a message when the result is empty.
- **Inventory summary**: shows the product totals, the low-stock threshold and the number of available products in the selected category.
- **Debug checks**: logs the inputs and every filter count so the results can be checked against the data.

## Project files

```text
02-inventory-intelligence-system/
├── README.md                              Project overview and progress
├── inventory.js                           Application source
├── inventory-utils.js                     Low-stock and category filters
├── inventory.test.js                      Stage 04 automated tests (node:test)
└── docs/
    ├── bug-report-01-category-filter.md   Stage 04 bug report (BUG-001)
    ├── stage-01-requirements.js           Stage 01 requirements analysis
    ├── stage-02-application-planning.js   Stage 02 application plan
    ├── stage-04-testing-and-debugging.js  Stage 04 testing concepts and notes
    └── test-plan.md                       Stage 04 test plan (in progress)
```
