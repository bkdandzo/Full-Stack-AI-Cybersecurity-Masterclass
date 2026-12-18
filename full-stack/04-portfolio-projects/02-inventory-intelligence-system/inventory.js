/*
 * FULL-STACK SOFTWARE ENGINEERING MASTERCLASS
 *
 * Phase: 1 - Absolute Beginner
 * Module: JavaScript Data Handling Fundamentals
 *
 * Portfolio Project: 02
 * Project: Inventory Intelligence System
 *
 * Stage: 03 - Core Implementation
 * Challenge: 3A - Inventory Foundation
 *
 * Client: KayTech Store
 * Version: 1.0.0
 *
 * Skills:
 * - Data modelling
 * - Application configuration
 * - Array iteration
 * - Product searching
 * - Defensive programming
 * - Data integrity
 */

const {
  isLowStock,
  getAvailableCategoryProducts,
} = require("./inventory-utils");

// SECTION 01: APPLICATION DATA
// const products = [];
const products = [
  {
    productId: 101,
    name: "Laptop",
    category: "Computers",
    stock: 12,
    supplier: { name: "Dell" },
  },
  {
    productId: 102,
    name: "Monitor",
    category: "Computers",
    stock: 3,
    supplier: { name: "Samsung" },
  },
  {
    productId: 103,
    name: "Keyboard",
    category: "Accessories",
    stock: 0,
    supplier: { name: "Logitech" },
  },
  {
    productId: 104,
    name: "Mouse",
    category: "Accessories",
    stock: 25,
  },
  {
    productId: 105,
    name: "Webcam",
    category: "Accessories",
    stock: 2,
    supplier: null,
  },
  {
    productId: 106,
    name: "Smartphone",
    category: "Phones",
    stock: 15,
    supplier: { name: "Apple" },
  },
  {
    productId: 107,
    name: "Headphones",
    category: "Audio",
    stock: 5,
    supplier: { name: null },
  },
  {
    productId: 108,
    name: "Bluetooth Speaker",
    category: "Audio",
    stock: 0,
    supplier: { name: "JBL" },
  },
  {
    productId: 109,
    name: "USB-C Hub",
    category: "Accessories",
    stock: 4,
    supplier: { name: "" },
  },
  {
    productId: 110,
    name: "Tablet",
    category: "Computers",
    stock: 0,
    supplier: { name: "Samsung" },
  },
];

// Challenge: 3A - Inventory Foundation
// SECTION 02: APPLICATION CONFIGURATION
const searchId = 103;
const lowStockThreshold = 5;
const selectedCategory = "Accessories";

// SECTION 03: ORIGINAL DATA SNAPSHOT
const snapshotBefore = JSON.stringify(products);

// SECTION 04: DISPLAY ALL PRODUCTS
for (const product of products) {
  console.log(
    `ID: ${product.productId} | Product: ${product.name} | Stock: ${product.stock}`,
  );
}

// SECTION 05: PRODUCT SEARCH
const foundProduct = products.find((product) => {
  return product.productId === searchId;
});
if (foundProduct !== undefined) {
  console.log(
    `Product found: ${foundProduct.name} | Stock: ${foundProduct.stock}`,
  );
} else {
  console.log("Product not found.");
}

// Task 3B.1 — In-stock products
const inStockProducts = products.filter((product) => product.stock > 0);
console.log(`Available products: ${inStockProducts.length}`);
console.log(inStockProducts);

// Task 3B.2 — Out-of-stock products
const outOfStockProducts = products.filter((product) => product.stock === 0);
console.log(`Out-of-stock products: ${outOfStockProducts.length}`);
console.log(outOfStockProducts);

// Task 3B.3 — Low-stock products
const lowStockProducts = products.filter((product) =>
  isLowStock(product.stock, lowStockThreshold),
);
console.log(`Low-stock products: ${lowStockProducts.length}`);
console.log(lowStockProducts);

// Task 3B.4 — Available products by category
const availableCategoryProducts = getAvailableCategoryProducts(
  products,
  selectedCategory,
);

if (availableCategoryProducts.length === 0) {
  console.log("No available products in this category.");
} else {
  console.log(
    `Available products in ${selectedCategory}: ${availableCategoryProducts.length}`,
  );
  console.log(availableCategoryProducts);
}

// DEBUG: Verify application inputs
console.log("Total product records:", products.length);
console.log("Low-stock threshold:", lowStockThreshold);
console.log("Selected category:", selectedCategory);

// DEBUG: Verify inventory filtering results
console.log("Total products:", products.length);
console.log("In stock:", inStockProducts.length);
console.log("Out of stock:", outOfStockProducts.length);
console.log("Low stock:", lowStockProducts.length);
console.log("Available category:", availableCategoryProducts.length);

/*
 * FULL-STACK SOFTWARE ENGINEERING MASTERCLASS
 *
 * Phase: 01 - Absolute Beginner
 * Module: 06 - JavaScript Data Handling
 * Topic: Data Transformation and Defensive Programming
 *
 * Portfolio Project: 02
 * Project: Inventory Intelligence System
 *
 * Stage: 03 - Core Implementation
 * Challenge: 3C - Report Generation
 *                 and Defensive Programming
 *
 * Skills:
 * - Data transformation
 * - Template literals
 * - Array methods
 * - Optional chaining
 * - Nullish coalescing
 * - Defensive programming
 * - Business reporting
 */

// Business requirements
// - Transform all products using .map().
// - Store the resulting array in inventoryReports.
// - Include ID, name, category, stock and supplier name.
// - Use "Unknown Supplier" when the supplier name is null or undefined.
// - Preserve empty supplier names.
// - Display the resulting array without modifying the original products.

// SECTION 10: COMPLETE INVENTORY REPORT
// Task 3C.1
const inventoryReports = products.map(
  (product) =>
    `ID: ${product.productId} | ${product.name} | ${product.category} | Stock: ${product.stock} | Supplier: ${product.supplier?.name ?? "Unknown Supplier"}`,
);
console.log(inventoryReports);

// SECTION 11: LOW-STOCK REPORT
// Task 3C.2 - Generate restocking alerts
const lowStockReports = lowStockProducts.map(
  (product) => `RESTOCK ALERT | ${product.name} | Remaining: ${product.stock}`,
);
if (lowStockReports.length === 0) {
  console.log("No products require restocking.");
} else {
  console.log(lowStockReports);
}

// SECTION 12: AVAILABLE CATEGORY REPORT
// Task 3C.3 - Generate category availability reports
const availableCategoryReports = availableCategoryProducts.map(
  (product) =>
    `${product.name} | ${product.category} | Available units: ${product.stock}`,
);
if (availableCategoryReports.length === 0) {
  console.log("No available products in this category.");
} else {
  console.log(availableCategoryReports);
}

// Challenge: 3D - Application Integration and Data Integrity
// ======================================================
// Data integrity means ensuring that your data remains accurate, consistent and protected from unintended changes.

// SECTION 13: INVENTORY SUMMARY
console.log("\n========== INVENTORY SUMMARY ==========\n");
console.log(`Total registered products: ${products.length}`);
console.log(`In-stock products: ${inStockProducts.length}`);
console.log(`Out-of-stock products: ${outOfStockProducts.length}`);
console.log(`Low-stock products: ${lowStockProducts.length}`);
console.log(`Low-stock threshold: ${lowStockThreshold}`);
console.log(`Selected category: ${selectedCategory}`);
console.log(
  `Available products in selected category: ${availableCategoryProducts.length}`,
);
console.log("\n=======================================\n");

// // TEMPORARY TEST: Simulate unintended data mutation
// //products[0].stock = 999;

// SECTION 14: DATA INTEGRITY VERIFICATION
const snapshotAfter = JSON.stringify(products);

if (snapshotBefore === snapshotAfter) {
  console.log("Data integrity check: PASSED");
  console.log("Original inventory records remain unchanged.");
} else {
  console.log("Data integrity check: FAILED");
  console.log("Original inventory records have been modified.");
}

// Task 3D.3 — Independent engineering reasoning
// const employees = [
//   { name: "Ama", salary: 3000 },
//   { name: "Kofi", salary: 4500 },
// ];

// const selectedEmployees = employees.filter(
//   (employee) => employee.salary > 3500,
// );

// selectedEmployees[0].salary = 6000;

// console.log(employees[1].salary);
