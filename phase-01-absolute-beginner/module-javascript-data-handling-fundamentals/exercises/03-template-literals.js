/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 3 - Displaying Student Information with Template Literals
*/

// Student data (same records as Lesson 2)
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

// Challenge 3 — Displaying Student Information
// Learn how to combine text and JavaScript values using template literals.
const product = {
  name: "MacBook Pro",
  price: 18000,
};
console.log(`The ${product.name} costs GHS ${product.price}`);

// Challenge 3B — Building a Student Report
const pupil = pupils[1];

console.log(
  `Student: ${pupil?.name} | Age: ${pupil?.age} | Guardian: ${pupil.guardian?.name ?? "Not provided"}`,
);
