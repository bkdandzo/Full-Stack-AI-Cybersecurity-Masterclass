/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 1 - Accessing Nested Data with Optional Chaining (?.)
*/

const students = [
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

// Optional Chaining (?.)
console.log(students[1]?.guardian);

const kids = [
  {
    name: "Ama",
    guardian: {
      name: "Mrs. Mensah",
    },
  },
  {
    name: "Kofi",
  },
];
console.log(kids[0].guardian?.name);
