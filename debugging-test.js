/* 
FULL-STACK SOFTWARE ENGINEERING MASTERCLASS

Phase: 1 - Absolute Beginner
Module: JavaScript Data Handling Fundamentals

Assessment: 01 - Cumulative Mastery Assessment
Section: 03 - Debugging
Question: 05 - Faulty Order Processing System

Objective:
Identify, explain and correct logical errors in a real-world JavaScript application.
*/

// Real-world engineering scenario
// KayTech Store needs an order processing system.

// The system must retrieve all paid orders and generate a readable report containing customer names and order amounts.

// A junior developer submits the following code for your review.

// Buggy code
// const orders = [
//   { id: 101, customer: "Ama", amount: 500, paid: true },
//   { id: 102, customer: "Kofi", amount: 1200, paid: false },
//   { id: 103, customer: "Abena", amount: 800, paid: true },
//   { id: 104, customer: "Yaw", amount: 300, paid: false },
// ];

// const paidOrders = orders.filter((order) => {
//   order.paid === true;
// });

// const orderReports = paidOrders.map((order) => {
//   return `${order.name} | Amount: GH₵${order.amount}`;
// });

//   console.log("No paid orders found.");
// if (orderReports === []) {
// } else {
//   console.log(orderReports);
// }

// Correction
// const orders = [
//   { id: 101, customer: "Ama", amount: 500, paid: true },
//   { id: 102, customer: "Kofi", amount: 1200, paid: false },
//   { id: 103, customer: "Abena", amount: 800, paid: true },
//   { id: 104, customer: "Yaw", amount: 300, paid: false },
// ];

// const paidOrders = orders.filter((order) => order.paid === true);

// const orderReports = paidOrders.map((order) => {
//   return `${order.customer} | Amount: GH₵${order.amount}`;
// });

// if (orderReports.length === 0) {
//   console.log("No paid orders found.");
// } else {
//   console.log(orderReports);
// }

const orders = [
  { id: 101, customer: "Ama", total: 500, paid: true },
  { id: 102, customer: "Kofi", total: 200, paid: false },
  { id: 103, customer: "Abena", total: 800, paid: true },
  { id: 104, customer: "Yaw", total: 100, paid: true },
];

const orderReports = orders
  .filter((order) => order.paid === true && order.total >= 300)
  .map((order) => `${order.customer} | GH₵${order.total}`);

console.log(orderReports);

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

/*
Section: 06 - Technical Interview

Question: 08E - Independent Problem-Solving
Scenario: Customer Discount Eligibility System
*/

const customers = [
  {
    id: 101,
    name: "Ama",
    active: true,
    totalSpent: 4500,
    membership: { level: "Gold" },
  },
  {
    id: 102,
    name: "Kofi",
    active: true,
    totalSpent: 1500,
    membership: { level: "Silver" },
  },
  {
    id: 103,
    name: "Abena",
    active: false,
    totalSpent: 8000,
    membership: { level: "Gold" },
  },
  {
    id: 104,
    name: "Yaw",
    active: true,
    totalSpent: 3500,
  },
  {
    id: 105,
    name: "Akosua",
    active: true,
    totalSpent: 6000,
    membership: null,
  },
  {
    id: 106,
    name: "Kwame",
    active: true,
    totalSpent: 3000,
    membership: { level: "Bronze" },
  },
];
const minimumSpending = 3000;


const snapshotBefore = JSON.stringify(customers);

// 1. Only active customers qualify.
const activeCustomers = customers.filter(
  (customer) => customer.active === true,
);

// 2. Customers must have spent at least the minimum spending amount.
const minSpenders = activeCustomers.filter(
  (customer) => customer.totalSpent >= minimumSpending,
);

// 3. Customers with missing or null membership levels must display Standard.
// 4. Generate an array of formatted customer reports.
const reports = minSpenders.map((customer) => {
  return `Customer: ${customer.name} | Membership: ${customer.membership?.level ?? "Standard"} | Spent: GH₵${customer.totalSpent}`;
});

// 5. If no customers qualify, display No eligible customers found.
if (reports.length === 0) {
  console.log("No eligible customers found.");
} else {
  console.log(reports);
}

// 6. Preserve the original customer records.
// Snapshot AFTER generating the reports
const snapshotAfter = JSON.stringify(customers);

// Compare both snapshots with strict equality
const isUnchanged = snapshotBefore === snapshotAfter;

console.log(`Original data preserved: ${isUnchanged}`);
