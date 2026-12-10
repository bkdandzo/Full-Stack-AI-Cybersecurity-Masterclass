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

// SECTION 01: APPLICATION DATA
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
const searchId = 105;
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
