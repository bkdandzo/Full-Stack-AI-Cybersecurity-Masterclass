/*
 * FULL-STACK SOFTWARE ENGINEERING MASTERCLASS
 *
 * Phase: 1 - Absolute Beginner
 * Module: JavaScript Data Handling Fundamentals
 *
 * Assessment: 01 - Cumulative Mastery Assessment
 * Section: 07 - Practical Engineering Assignment
 *
 * Portfolio Project: 02
 * Project Name: Inventory Intelligence System
 *
 * Stage: 01 - Requirements Analysis
 *
 * Client: KayTech Store
 * Language: JavaScript
 */

/*
 * ============================================================
 * PART A: REQUIREMENTS → DATA OR LOGIC
 * ============================================================
 *
 * Data  = something each product object must store.
 * Logic = something the program works out from the data.
 * Most requirements need both: data to work on, and logic to work it out.
 *
 *  Req 1  - Display all products      → Logic         Loop over the products array (for...of or .map()).
 *  Req 2  - Search by unique ID       → Data + Logic  Each product needs a productId; .find() matches it.
 *  Req 3  - Handle failed search      → Logic         .find() returns undefined, so check it with if...else.
 *  Req 4  - In-stock products         → Data + Logic  Each product needs a stock number; .filter() keeps stock > 0.
 *  Req 5  - Out-of-stock products     → Logic         .filter() keeps stock === 0 (uses the same stock data).
 *  Req 6  - Low-stock products        → Logic         .filter() keeps stock > 0 && stock <= restockThreshold.
 *  Req 7  - Available by category     → Data + Logic  Each product needs a category; .filter() checks category and stock > 0.
 *  Req 8  - Formatted reports         → Logic         .map() + template literals turn each product into a report line.
 *  Req 9  - "Unknown Supplier"        → Data + Logic  supplier may be missing or null; ?. + ?? give "Unknown Supplier".
 *  Req 10 - Empty results             → Logic         Check .length === 0 after .filter(), and undefined after .find().
 *  Req 11 - Preserve original records → Logic         .filter() and .map() return new arrays; a JSON.stringify()
 *                                                     snapshot before and after proves nothing changed.
 *  Req 12 - Configurable values       → Logic         Search ID, category and threshold live in named constants,
 *                                                     not hard-coded inside the functions.
 */

/*
 * ============================================================
 * PART B: PRODUCT DATA MODEL
 * ============================================================
 *
 * Property      | Data type        | Purpose
 * --------------|------------------|------------------------------------------------------------
 * productId     | number           | Unique identifier for each product, used to search (Req 2, 3).
 * name          | string           | Product name shown in listings and reports (Req 1, 8).
 * category      | string           | Product group, e.g. "Computers", used to filter by category (Req 7).
 * stock         | number           | Quantity available. Decides in stock, out of stock and low stock
 *               |                  | (Req 4, 5, 6, 7, 8).
 * supplier      | object or null   | Who supplies the product, e.g. { name: "Dell" }. May be missing
 *               |                  | or null (Req 8, 9).
 *
 * Example product:
 *   { productId: 101, name: "Laptop", category: "Computers", stock: 12, supplier: { name: "Dell" } }
 *
 * Design decisions:
 * - productId is a number because: it's a counting ID (101, 102, ...) and searches use strict
 *   equality (===). The search value must also be a number, because "101" === 101 is false.
 * - The restocking threshold lives in: one configurable constant outside the products,
 *   e.g. const restockThreshold = 5. It's a business rule, not product data, so management can
 *   change it in one place (Req 12) without editing every product.
 * - Status (Healthy / Low / Out) is calculated, not stored, because it depends only on stock and
 *   the threshold. If it were stored, it could go out of date: stock could change to 0 while
 *   status still says "Healthy". Calculating it keeps one source of truth.
 *     stock === 0                         → "Out of stock"
 *     stock > 0 && stock <= threshold     → "Low stock"
 *     stock > threshold                   → "Healthy"
 */

/*
 * ============================================================
 * PART C: SUPPLIER REPRESENTATION
 * ============================================================
 *
 * How supplier is stored and why: as a nested object, supplier: { name: "Dell" }. An object leaves
 * room to add more supplier details later (phone, email) without changing the product's shape,
 * and it gives us real nested data to read safely.
 *
 * Case 1 - Supplier available:
 *   Looks like: supplier: { name: "Dell" }
 *   Meaning:    The supplier is known and recorded.
 *
 * Case 2 - Supplier missing (property not present):
 *   Looks like: { productId: 104, name: "Mouse", category: "Accessories", stock: 25 }
 *   Reading it gives: product.supplier is undefined, and product.supplier.name would crash with
 *                     a TypeError (cannot read properties of undefined).
 *   Meaning:    Supplier information was never entered.
 *
 * Case 3 - Supplier explicitly null:
 *   Looks like: supplier: null
 *   Meaning:    Someone deliberately recorded "no supplier", for example the supplier was removed
 *               or is not yet assigned.
 *
 * How the report handles cases 2 and 3:
 *   product.supplier?.name ?? "Unknown Supplier"
 *   ?. stops safely when supplier is undefined or null and returns undefined instead of crashing.
 *   ?? then replaces that undefined with "Unknown Supplier".
 *
 *   Note: an empty name, supplier: { name: "" }, is not null or undefined, so ?? keeps "" and the
 *   report shows a blank. The requirement only covers null and undefined, so this is accepted
 *   here, and it will be tested as an edge case in Stage 04.
 */
