/*
FULL-STACK SOFTWARE ENGINEERING MASTERCLASS

Phase: 1 - Absolute Beginner
Module: JavaScript Data Handling Fundamentals

Assessment: 01 - Cumulative Mastery Assessment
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
