/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 5 - Searching Records with .find()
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

/*
 Project: 01 - Student Records Explorer
 Challenge: 5B - Building a Student Search Feature
 
 Objective:
 Find a specific student in an array using .find() and display the student's information.
*/
const foundStudent = pupils.find((pupil) => {
  return pupil.name === "Abena";
});
console.log(`Student Found: ${foundStudent.name} | Age: ${foundStudent.age}`);

/* 
  Project: 01 - Student Records Explorer
  Challenge: 5C - Handling Missing Student Records
  Topic: Array .find() and Conditional Statements
 
  Objective:
  Safely handle a student search when no matching student exists in the database.
  Search for a student and safely handle cases where the student does not exist.
*/
const searchName = "Yaw";

const locatedPupil = pupils.find((pupil) => {
  return pupil.name === searchName;
});
if (locatedPupil) {
  console.log(
    `Student Found: ${locatedPupil.name} | Age: ${locatedPupil.age} `,
  );
} else {
  console.log(`Student ${searchName} was not found`);
}
