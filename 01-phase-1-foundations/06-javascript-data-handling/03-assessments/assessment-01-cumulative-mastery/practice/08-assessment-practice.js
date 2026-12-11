/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Assessment: 01 - Cumulative Mastery Assessment (practice questions)

  - Premium products: two implementations of the same logic
  - Loyalty points: ?? keeps a valid 0
  - Predict the output: the missing return trap
*/

// Independent Assessment Test
// Products JSON
const products = [
  { name: "Laptop", price: 5000, inStock: true },
  { name: "Mouse", price: 150, inStock: true },
  { name: "Keyboard", price: 300, inStock: false },
  { name: "Monitor", price: 2000, inStock: true },
  { name: "Headphones", price: 450, inStock: false },
  { name: "USB Cable", price: 50, inStock: true },
  { name: "Printer", price: 1800, inStock: false },
  { name: "Webcam", price: 600, inStock: true },
];

// Implementation A
const availableProducts = products.filter(
  (product) => product.inStock === true,
);

const premiumProducts = availableProducts.filter(
  (product) => product.price >= 500,
);

const productNames = premiumProducts.map((product) => product.name);
console.log(availableProducts);
console.log(premiumProducts);

console.log(products[0].price);

// Implementation B
// const productNames = products
//   .filter((product) => product.inStock === true && product.price >= 500)
//   .map((product) => product.name);

// console.log(productNames);

// const customers = [
//   {
//     name: "Ama",
//     profile: { loyaltyPoints: 120 },
//   },
//   {
//     name: "Kofi",
//     profile: { loyaltyPoints: 0 },
//   },
//   {
//     name: "Abena",
//     profile: null,
//   },
//   {
//     name: "Yaw",
//   },
// ];

// const reports = customers.map((customer) => {
//   return `${customer.name}: ${customer.profile?.loyaltyPoints ?? "Not available"}`;
// });

// console.log(reports);

const numbers = [10, 20, 30, 40, 50];

const resultA = numbers.filter((number) => {
  number >= 30;
});

const resultB = numbers.map((number) => {
  number * 2;
});

const resultC = numbers
  .filter((number) => number >= 30)
  .map((number) => {
    number * 2;
  });

console.log(resultA);
console.log(resultB);
console.log(resultC);
