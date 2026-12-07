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
