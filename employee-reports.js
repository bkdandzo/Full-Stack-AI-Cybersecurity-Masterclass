/* 
  Independent Coding Challenge
  Assessment: 01 - Cumulative Mastery Assessment

  Section: 04 - Independent Coding
  Question: 06 - Employee Payroll Report System

  Objective:
  Build a functional payroll reporting system from business requirements independently.

  Skills:
  - Problem decomposition
  - Array manipulation
  - Nested objects
  - Safe data access
  - Conditional logic
  - Defensive programming
  - Software testing
*/

// Business scenario
// You have been hired as a junior software developer at KayTech Solutions.

// The Human Resources department needs a payroll reporting system to identify eligible employees and generate readable reports.

// You receive the following data from the company's database.

const employees = [
  {
    id: 101,
    name: "Ama",
    salary: 4500,
    active: true,
    department: { name: "Engineering" },
  },
  {
    id: 102,
    name: "Kofi",
    salary: 2800,
    active: true,
    department: { name: "Marketing" },
  },
  {
    id: 103,
    name: "Abena",
    salary: 6000,
    active: false,
    department: { name: "Finance" },
  },
  {
    id: 104,
    name: "Yaw",
    salary: 3500,
    active: true,
  },
  {
    id: 105,
    name: "Akosua",
    salary: 5200,
    active: true,
    department: null,
  },
  {
    id: 106,
    name: "Kwame",
    salary: 3000,
    active: true,
    department: { name: "IT" },
  },
];

const minimumSalary = 3000;

// Snapshot BEFORE: JSON.stringify turns the array into a string, so === compares
// the actual contents. (Comparing two arrays directly with === only checks whether
// they are the same reference in memory, not whether their data matches.)
const snapshotBefore = JSON.stringify(employees);

// 1. Select only active employees and 2. Select employees earning at least the minimum salary.
const activeEmployees = employees.filter((employee) => {
  return employee.active === true && employee.salary >= minimumSalary;
});

const minSalaryEmployees = activeEmployees
  // 3. Safely retrieve each employee's department name.
  .map(
    (activeEmployee) =>
      `${activeEmployee.name} | ${activeEmployee.department?.name ?? "Unassigned"} | GH₵${activeEmployee.salary}`,
  );

// 6. Display "No eligible employees found." when no employees qualify.
if (minSalaryEmployees.length === 0) {
  console.log("No eligible employees found.");
} else {
  console.log(minSalaryEmployees);
}

// 7. Preserve the original employee data.
// Snapshot AFTER generating the reports
const snapshotAfter = JSON.stringify(employees);

// Compare both snapshots with strict equality
const isUnchanged = snapshotBefore === snapshotAfter;

console.log(`Original data preserved: ${isUnchanged}`);
