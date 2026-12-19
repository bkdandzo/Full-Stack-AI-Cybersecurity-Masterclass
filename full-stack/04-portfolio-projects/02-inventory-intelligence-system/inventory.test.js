// PHASE 01: ABSOLUTE BEGINNER
// MODULE 06: JAVASCRIPT DATA HANDLING
// TOPIC: SOFTWARE TESTING
// PROJECT 02: INVENTORY INTELLIGENCE SYSTEM
// STAGE 04: TESTING AND DEBUGGING
// CHALLENGE 4C.1: INTRODUCTION TO ASSERTIONS

const {
  isLowStock,
  getAvailableCategoryProducts,
} = require("./inventory-utils");

// const assert = require("node:assert/strict");

// const stock = 5;
// const threshold = 5;

// const actual = stock > 0 && stock <= threshold;

// assert.strictEqual(actual, true);

// console.log("Test 1 passed.");

// CHALLENGE 4C.2: NODE.JS TEST RUNNER
const test = require("node:test");
const assert = require("node:assert/strict");

test("Stock equal to threshold should count as low stock", () => {
  const stock = 5;
  const threshold = 5;

  const actual = isLowStock(stock, threshold);

  assert.strictEqual(actual, true);
});

test("Zero stock should not count as low stock (out of stock)", () => {
  const stock = 0;
  const threshold = 5;

  const actual = isLowStock(stock, threshold);

  assert.strictEqual(actual, false);
});

test("Stock just above threshold should not count as low stock", () => {
  const stock = 6;
  const threshold = 5;

  const actual = isLowStock(stock, threshold);

  assert.strictEqual(actual, false);
});

// CHALLENGE 4C.4: INDEPENDENT AUTOMATED TESTING
// TASK 4C.4B: AUTOMATED ARRAY TESTING
const testProducts = [
  {
    productId: 201,
    name: "Mouse",
    category: "Accessories",
    stock: 10,
  },
  {
    productId: 202,
    name: "Keyboard",
    category: "Accessories",
    stock: 0,
  },
  {
    productId: 203,
    name: "Laptop",
    category: "Computers",
    stock: 5,
  },
  {
    productId: 204,
    name: "Webcam",
    category: "Accessories",
    stock: 3,
  },
];

// Test 4
// Accessories filtering
test("Accessories filter returns complete in-stock Mouse and Webcam objects", () => {
  const expected = [
    {
      productId: 201,
      name: "Mouse",
      category: "Accessories",
      stock: 10,
    },
    {
      productId: 204,
      name: "Webcam",
      category: "Accessories",
      stock: 3,
    },
  ];
  const actual = getAvailableCategoryProducts(testProducts, "Accessories");
  assert.deepStrictEqual(actual, expected);
});

// Test 5
// Category with no matching products
test("Category with no matching products returns an empty array", () => {
  const actual = getAvailableCategoryProducts(testProducts, "Gaming");
  assert.deepStrictEqual(actual, []);
});

// Test 6
// Empty products array
test("Empty products array returns an empty array", () => {
  const actual = getAvailableCategoryProducts([], "Accessories");
  assert.deepStrictEqual(actual, []);
});

// Test 7
// Original data integrity
test("Filtering does not modify the original product records", () => {
  const snapshotBefore = JSON.stringify(testProducts);
  getAvailableCategoryProducts(testProducts, "Accessories");
  const snapshotAfter = JSON.stringify(testProducts);
  assert.strictEqual(snapshotAfter, snapshotBefore);
});

// CHALLENGE 4D.1: ADDITIONAL LOW-STOCK TEST CASES
// Test 8
// Test 8: Negative stock should not count as low stock.
test("Negative stock should not count as low stock", () => {
  // Arrange
  const stock = -3;
  const threshold = 5;
  const expected = false;

  // Act
  const actual = isLowStock(stock, threshold);

  // Assert
  assert.strictEqual(actual, expected);
});

// Test 9: Stock of one should qualify as low stock when the threshold is five.
test("Stock of one should qualify as low stock", () => {
  // Arrange
  const stock = 1;
  const threshold = 5;
  const expected = true;

  // Act
  const actual = isLowStock(stock, threshold);

  // Assert
  assert.strictEqual(actual, expected);
});

// Test 10: Positive stock should not qualify when the threshold is zero.
test("Positive stock should not qualify with a zero threshold", () => {
  // Arrange
  const stock = 1;
  const threshold = 0;
  const expected = false;

  // Act
  const actual = isLowStock(stock, threshold);

  // Assert
  assert.strictEqual(actual, expected);
});

// CHALLENGE 4D.2: DEFECT INVESTIGATION

// Concept: Investigating a software defect
// Professional software engineers investigate the cause of a problem before attempting to fix it.

// A good debugging workflow involves:
// 1. Understanding the business requirement.
// 2. Identifying the incorrect behaviour.
// 3. Locating the cause.
// 4. Correcting the defect.
// 5. Verifying the correction.

const products = [
  { name: "Mouse", category: "Accessories", stock: 10 },
  { name: "Keyboard", category: "Accessories", stock: 0 },
  { name: "Monitor", category: "Computers", stock: 5 },
  { name: "Webcam", category: "Accessories", stock: 3 },
];

// function getAvailableCategoryProducts(products, category) {
//   return products.filter(
//     (product) => product.category === category && product.stock > 0,
//   );
// }

// function getAvailableCategoryProducts(products, category) {
//   return products.filter(
//     (product) => product.category === category || product.stock > 0,
//   );
// }
getAvailableCategoryProducts(products, "Accessories");

// const user = {
//   name: "Kofi",
//   role: "customer",
//   active: true,
// };

// const canAccessDashboard = user.role === "admin" || user.active === true;
