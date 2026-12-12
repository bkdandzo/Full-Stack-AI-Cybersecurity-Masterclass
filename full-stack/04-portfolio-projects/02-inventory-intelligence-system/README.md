# Inventory Intelligence System

**Client:** KayTech Store · **Language:** JavaScript

A JavaScript application that automates inventory reviews: finding available, low-stock and out-of-stock products, searching by ID, filtering by category, and producing formatted reports.

> Usage documentation is scheduled for Stage 6. See the [authoritative course progress record](../../PROGRESS.md) for the current checkpoint.

## Stage progress

| Stage | Marks | Status |
|---|---|---|
| 01 – Requirements analysis | 15 | ✅ Assessed, 14.5/15 — [requirements](docs/stage-01-requirements.js) |
| 02 – Application planning | 10 | ✅ Assessed, 9.5/10 — [planning record](docs/stage-02-application-planning.js) |
| 03 – Core implementation | 30 | 🟡 In progress — 3A 8/8, 3B 8/8, 3C awaiting review |
| 04 – Testing and debugging | 20 | ⚪ Not started |
| 05 – Code quality and refactoring | 10 | ⚪ Not started |
| 06 – GitHub documentation | 10 | ⚪ Not started |
| 07 – Technical defence | 5 | ⚪ Not started |

## Stage 03 progress

| Challenge | Focus | Status |
|---|---|---|
| 3A – Inventory Foundation | Product data, configuration, data snapshot, display all products, search by ID | ✅ Complete |
| 3B – Inventory Filtering | In-stock, out-of-stock, low-stock and available-by-category filters | ✅ Complete |
| 3C – Report Generation and Defensive Programming | Full inventory, low-stock and category availability reports | 🟡 Three reports implemented, assessment pending |
| 3D – Integration | Bringing the features together | ⚪ Not started |

## Implemented so far

All code is in [inventory.js](inventory.js).

- **Product data**: 10 product records, including deliberate edge cases for supplier data (missing, `null`, a `null` name and an empty name).
- **Configuration**: `searchId`, `lowStockThreshold` and `selectedCategory` kept as named constants in one section.
- **Data snapshot** records the original products with `JSON.stringify()`. The script currently takes only the initial snapshot.
- **Display all products**: one line per product, showing its ID, name and stock.
- **Search by ID**: uses `.find()` and handles the "not found" case.
- **Stock filters**: uses `.filter()` for in-stock (`stock > 0`), out-of-stock (`stock === 0`) and low-stock (`stock > 0 && stock <= lowStockThreshold`) products.
- **Category filter**: available products in the selected category, with a message when the result is empty.
- **Debug checks**: logs the inputs and every filter count so the results can be checked against the data.

## Project files

```text
02-inventory-intelligence-system/
├── README.md                              Project overview and progress
├── inventory.js                           Application source
└── docs/
    ├── stage-01-requirements.js           Stage 01 requirements analysis
    └── stage-02-application-planning.js   Stage 02 application plan
```
