# Inventory Intelligence System

**Client:** KayTech Store · **Language:** JavaScript

A JavaScript application that automates inventory reviews: finding available, low-stock and out-of-stock products, searching by ID, filtering by category, and producing formatted reports.

> Usage documentation is scheduled for Stage 6. See the [authoritative course progress record](../../PROGRESS.md) for the current checkpoint.

## 2026-12-18 checkpoint

The tables below reflect the December 16 record. The working files now include 4C.4 category filtering and array tests. On December 18, all seven tests passed locally (three low-stock and four category tests). The learner used AI help for some testing work. Record this as **Assisted** practice. Independent testing mastery remains pending.

The course update reports 4D.1 pending. Check the original brief and resolve the open 4B.3 record before proceeding. See the [grade discrepancy and next steps](../../PROGRESS.md#2026-12-18-stage-04-clarification). Keep the original assessment scope. Ask the learner to explain the code and interpret the run, then reassess testing separately with a fresh equivalent task after targeted practice.

## Stage progress

| Stage | Marks | Status |
|---|---|---|
| 01 – Requirements analysis | 15 | ✅ Assessed, 14.5/15 — [requirements](docs/stage-01-requirements.js) |
| 02 – Application planning | 10 | ✅ Assessed, 9.5/10 — [planning record](docs/stage-02-application-planning.js) |
| 03 – Core implementation | 30 | ✅ Assessed, 30/30 — 3A 8/8, 3B 8/8, 3C 8/8, 3D 6/6 |
| 04 – Testing and debugging | 20 | 🟡 In progress — 4A and 4B.1–4B.2 written, 4B.3 open, 4C started; not yet assessed |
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

Work done on 2026-12-15. None of it has been assessed yet.

| Challenge | Focus | Status |
|---|---|---|
| 4A – Test Design and Test Cases | Seven test cases (TC-001 to TC-007) covering positive, negative, boundary and edge-case tests, plus written answers on why failure cases matter and why expected results come first | 🟡 Written, awaiting review |
| 4B – Boundary Values and Edge Cases | 4B.1: boundary-value table for low stock (TC-008 to TC-014). 4B.2: empty-inventory run, all nine checks matched. 4B.3: defect detection | 🟡 4B.1–4B.2 written, 4B.3 not started |
| 4C – Automated Testing | 4C.1: first assertion with `node:assert/strict`. 4C.2: three low-stock boundary tests with the built-in `node:test` runner | 🟡 In progress |

Testing concepts and notes are in [stage-04-testing-and-debugging.js](docs/stage-04-testing-and-debugging.js). Test cases and results are in the [test plan](docs/test-plan.md).

### Running the tests

From this folder, with Node.js 18 or later:

```bash
node --test inventory.test.js
```

Last run on 2026-12-15: 3 tests, 3 passed, 0 failed.

The tests currently check the low-stock condition (`stock > 0 && stock <= threshold`) on its own values, not the functions in `inventory.js`.

## Implemented so far

All code is in [inventory.js](inventory.js).

- **Product data**: 10 product records, including deliberate edge cases for supplier data (missing, `null`, a `null` name and an empty name).
- **Configuration**: `searchId`, `lowStockThreshold` and `selectedCategory` kept as named constants in one section.
- **Data integrity check**: takes a `JSON.stringify()` snapshot of the products at the start and end of the script, compares them, and prints `PASSED` or `FAILED`.
- **Display all products**: one line per product, showing its ID, name and stock.
- **Search by ID**: uses `.find()` and handles the "not found" case.
- **Stock filters**: uses `.filter()` for in-stock (`stock > 0`), out-of-stock (`stock === 0`) and low-stock (`stock > 0 && stock <= lowStockThreshold`) products.
- **Category filter**: available products in the selected category, with a message when the result is empty.
- **Inventory summary**: shows the product totals, the low-stock threshold and the number of available products in the selected category.
- **Debug checks**: logs the inputs and every filter count so the results can be checked against the data.

## Project files

```text
02-inventory-intelligence-system/
├── README.md                              Project overview and progress
├── inventory.js                           Application source
├── inventory.test.js                      Stage 04 automated tests (node:test)
└── docs/
    ├── stage-01-requirements.js           Stage 01 requirements analysis
    ├── stage-02-application-planning.js   Stage 02 application plan
    ├── stage-04-testing-and-debugging.js  Stage 04 testing concepts and notes
    └── test-plan.md                       Stage 04 test plan (in progress)
```
