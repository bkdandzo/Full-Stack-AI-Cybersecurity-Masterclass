// PHASE 01: ABSOLUTE BEGINNER
// MODULE 06: JAVASCRIPT DATA HANDLING
// TOPIC: AUTOMATED SOFTWARE TESTING
// PROJECT 02: INVENTORY INTELLIGENCE SYSTEM
// STAGE 04: TESTING AND DEBUGGING

// CHALLENGE 4C.3: REUSABLE INVENTORY FUNCTIONS
function isLowStock(stock, threshold) {
  return stock > 0 && stock <= threshold;
}

// CHALLENGE 4C.4: INDEPENDENT AUTOMATED TESTING
// TASK 4C.4A: REUSABLE CATEGORY FILTERING

// the correct implementation
function getAvailableCategoryProducts(products, category) {
  return products.filter(
    (product) => product.category === category && product.stock > 0,
  );
}

// the temporary defect
// function getAvailableCategoryProducts(products, category) {
//   return products.filter(
//     (product) => product.category === category || product.stock > 0,
//   );
// }

module.exports = { isLowStock, getAvailableCategoryProducts };
