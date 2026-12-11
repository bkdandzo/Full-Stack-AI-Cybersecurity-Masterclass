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
 * Stage: 02 - Application Planning
 *
 * Skills:
 * - Application architecture
 * - Data flow
 * - Problem decomposition
 * - Separation of concerns
 * - Algorithm design
 * - Pseudocode
 */

// Challenge: 2A.3.1 - Data Types and Business Logic
// const product = {
//   name: "Laptop",
//   stock: "10",
// };

// const newStock = 5;

// const totalStock = product.stock + newStock;

// console.log(totalStock);
// console.log(typeof totalStock);

// 4. Rewrite the corrected code, run it in VS Code and share the terminal output.
const product = {
  name: "Laptop",
  stock: "10",
};

const newStock = 5;

const totalStock = Number(product.stock) + newStock;

console.log(totalStock);
console.log(typeof totalStock);


// Challenge: 2B - Consolidated Application Planning
/*
==========================================================
  KAYTECH STORE — APPLICATION PLANNING
==========================================================

PART A — APPLICATION INPUTS
----------------------------------------------------------
Variable            | Data type        | Example         | Purpose
products            | Array of objects | Product records | Stores the inventory data
searchId            | Number           | 103             | Product ID to look up with .find()
lowStockThreshold   | Number           | 5               | Stock at or below this = low stock
selectedCategory    | String           | "Electronics"   | Category management wants to view

PART B — PROCESSING OPERATIONS
----------------------------------------------------------
Operation               | JS tool   | Condition / action                                   | Output
Search by ID            | .find()   | product.id === searchId                              | Object or undefined
In-stock products       | .filter() | product.stock > 0                                    | Array of objects
Out-of-stock products   | .filter() | product.stock === 0                                  | Array of objects
Low-stock products      | .filter() | product.stock > 0 && product.stock <= lowStockThreshold | Array of objects
Available by category   | .filter() | product.category === selectedCategory && product.stock > 0 | Array of objects
Formatted reports       | .map()    | Turn each product into a string;                     | Array of strings
                        |           | supplier: product.supplier?.name ?? "Unknown Supplier" |

PART C — EXECUTION PLAN
----------------------------------------------------------
Order: B → D → G → E → A → F → C
  B. Declare product records          (all steps need the data)
  D. Declare configuration variables  (filters need these values)
  G. Capture original data snapshot   (must happen before processing)
  E. Perform searching and filtering  (produces the results)
  A. Generate formatted reports       (.map() needs filtered results)
  F. Display results / empty messages (reports must exist first)
  C. Verify original data unchanged   (checks after everything has run)
==========================================================
*/