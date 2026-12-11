/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 2 - Handling Missing Information with Nullish Coalescing (??)
*/

// Challenge 2 — Handling Missing Information
// Nullish Coalescing Operator (??)
// Active Testing: Challenge 2
const pupils = [
  {
    name: "Ama",
    age: 17,
    guardian: {
      name: "Mrs. Mensah",
      phone: "0241234567",
    },
  },
  {
    name: "Kofi",
    age: 18,
  },
  {
    name: "Abena",
    age: 16,
    guardian: {
      name: "Mr. Owusu",
      phone: "0209876543",
    },
  },
];
console.log(pupils[1].guardian?.name ?? "Guardian information not available");
