// PHASE 01: ABSOLUTE BEGINNER
// MODULE 06: JAVASCRIPT DATA HANDLING
// TOPIC: SOFTWARE TESTING
// PROJECT 02: INVENTORY INTELLIGENCE SYSTEM
// STAGE 04: TESTING AND DEBUGGING
// CHALLENGE 4C.1: INTRODUCTION TO ASSERTIONS

const { isLowStock } = require("./inventory-utils");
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
