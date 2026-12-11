/*
  Phase: 1 - Absolute Beginner
  Module: JavaScript Data Handling Fundamentals
  Project: 01 - Student Records Explorer
  Lesson: 7 - Transforming Records with .map() and Chaining .filter().map()
*/

// Student data (same records as Lesson 6)
const studs = [
  { name: "Ama", age: 17 },
  { name: "Kofi", age: 18 },
  { name: "Abena", age: 16 },
  { name: "Yaw", age: 20 },
  { name: "Akosua", age: 19 },
  { name: "Kwame", age: 15 },
];

/*
  Topic: JavaScript Array Transformation
  Lesson: 7 - Array .map() Method

  .map() visits every element in an array, transforms it according to your instructions, and creates a new array containing the results.

  Notice that .map() produces a new array of strings, even though the original array contains objects. This is useful when preparing data for user interfaces, reports, dropdown menus, and API responses.
*/

/*
  Challenge: 7A - Transforming Student Records

  Objective:
  Use .map() to extract student names from an array of student objects.
 */

// const products = [
//   { name: "Laptop", price: 5000 },
//   { name: "Phone", price: 3000 },
//   { name: "Tablet", price: 2000 },
// ];

// const productNames = products.map((product) => {
//   return product.name;
// });

// console.log(productNames);

const classStudents = [
  { name: "Ama", age: 17 },
  { name: "Kofi", age: 18 },
  { name: "Abena", age: 16 },
];

const classStudentNames = classStudents.map((classStudent) => {
  return classStudent.name;
});

console.log(classStudentNames);

const goods = [
  { name: "Laptop", price: 5000 },
  { name: "Phone", price: 3000 },
  { name: "Tablet", price: 2000 },
];

const goodPrices = goods.map((good) => {
  return good.price;
});

console.log(goodPrices);

/*
  Project: 01 - Student Records Explorer
  Challenge: 7A - Extracting Student Names
*/
const studNames = studs.map((stud) => {
  return stud.name;
});
console.log(studNames);

/*
  Challenge: 7B - Generating Student Reports

  Objective:
  Transform student objects into readable report strings using .map() and template literals.
*/
const gadgets = [
  { name: "Laptop", price: 5000 },
  { name: "Phone", price: 3000 },
];

const descriptions = gadgets.map((gadget) => {
  return `${gadget.name} costs GH₵${gadget.price}`;
});
console.log(descriptions);

const employees = [
  { name: "Kofi", salary: 3000 },
  { name: "Ama", salary: 4500 },
];

const reports = employees.map((employee) => {
  return `${employee.name} earns GH₵${employee.salary}`;
});
console.log(reports);

const studentReports = studs.map((stud) => {
  return `Student: ${stud.name} | Age: ${stud.age}`;
});
console.log(studentReports);

/* 
  Challenge: 7C - Topic: Combining Array Methods

  Objective:
  Combine .filter() and .map()
*/

const workers = [
  { name: "Ama", salary: 2500 },
  { name: "Kofi", salary: 4000 },
  { name: "Yaw", salary: 5500 },
];

const highEarners = workers
  .filter((worker) => worker.salary >= 4000)
  .map((worker) => worker.name);

console.log(highEarners);

/* 
  Challenge: 7C - Generating Eligible Student Reports

  Objective:
  Combine .filter() and .map() to generate formatted reports for eligible students.

  Skills:
  - Data filtering
  - Data transformation
  - Method chaining
  - Problem-solving
  - Handling edge cases
*/
const minAge = 18;

const eligibleStudentReports = studs
  .filter((stud) => stud.age >= minAge)
  .map((stud) => `Student: ${stud.name} | Age: ${stud.age}`);

console.log(eligibleStudentReports);

/*
  Topic: Handling Edge Cases

  Challenge: 7D - Handling Empty Reports

  Objective:
  Handle situations where no students meet the eligibility requirements.

  Skills:
  - Method chaining
  - Conditional logic
  - Edge case handling
  - Critical thinking
  - User experience

  An edge case is an unusual or extreme situation your application needs to handle correctly.
*/
const miniAge = 25;

const eligibleStudentReportss = studs
  .filter((stud) => stud.age >= miniAge)
  .map((stud) => `Student: ${stud.name} | Age: ${stud.age}`);

console.log(eligibleStudentReportss.length);
if (eligibleStudentReportss.length === 0) {
  console.log(`No students meet the eligibility requirements.`);
} else {
  console.log(eligibleStudentReportss);
}

// Test Case 2
const numbers = [2, 5, 8, 11, 14];

const result = numbers
  .filter((number) => number > 7)
  .map((number) => number * 2);

console.log(result);

const products = [
  {
    name: "Laptop",
    stock: 5,
    supplier: { name: "Dell" },
  },
  {
    name: "Phone",
    stock: 0,
    supplier: { name: "Samsung" },
  },
  {
    name: "Mouse",
    stock: 12,
  },
  {
    name: "Keyboard",
    stock: 8,
    supplier: null,
  },
  {
    name: "Monitor",
    stock: 3,
    supplier: { name: "" },
  },
];

const inventoryReport = products
  .filter((product) => product.stock > 0)
  .map((product) => {
    return `${product.name} | Stock: ${product.stock} | Supplier: ${product.supplier?.name ?? "Unknown"}`;
  });

console.log(inventoryReport);
