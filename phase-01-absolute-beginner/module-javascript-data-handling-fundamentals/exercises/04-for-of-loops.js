/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 4 - Displaying Multiple Students with for...of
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

// Challenge 4 — Displaying Multiple Students
// New Concept: The for...of Loop
const laptops = ["Dell", "HP", "Lenovo"];

for (const laptop of laptops) {
  console.log(laptop);
}

// Challenge 4B — Generating Student Reports Automatically
for (const pupil of pupils) {
  console.log(
    `Student: ${pupil?.name} | Age: ${pupil?.age} | Guardian: ${pupil.guardian?.name ?? "Not provided"}`,
  );
}
