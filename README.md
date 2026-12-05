# Student Records Explorer

A beginner JavaScript project that stores student records as an array of objects and works with them: reading nested data safely, handling missing values, formatting reports, looping through records, searching for a student, filtering groups of students, transforming records with `.map()`, chaining `.filter()` with `.map()`, debugging a faulty order processing system, and building a payroll report that proves the original data was not changed.

> **Learning track:** Phase 1 (Absolute Beginner), JavaScript Data Handling Fundamentals
> **Status:** 🚧 In progress. Lesson 7 (`.map()` and chaining with `.filter()`) is done, plus a cumulative debugging assessment and an independent payroll challenge. `.reduce()` is next.

---

## What the project does

The program keeps a small set of student records. Some students have guardian details and some don't:

```js
const pupils = [
  { name: "Ama",   age: 17, guardian: { name: "Mrs. Mensah", phone: "0241234567" } },
  { name: "Kofi",  age: 18 },                       // no guardian on record
  { name: "Abena", age: 16, guardian: { name: "Mr. Owusu",  phone: "0209876543" } },
];
```

Using this data, the program:

- reads nested guardian information without crashing when it is missing
- shows a default message when a value doesn't exist
- prints a formatted report line for each student
- searches for a student by name and handles the case where no match is found
- filters students by age and shows a helpful message when nobody matches
- transforms student objects into a list of names and into ready-to-print report strings
- chains `.filter()` and `.map()` to build reports for eligible students only, with a message when nobody qualifies
- builds an inventory report that keeps only in-stock products and falls back to `"Unknown"` when supplier details are missing

---

## Concepts covered

| # | Challenge | Concept | What it does |
|---|-----------|---------|--------------|
| 1 | Accessing nested data | Optional chaining (`?.`) | Reads `guardian.name` safely and returns `undefined` instead of throwing an error |
| 2 | Handling missing information | Nullish coalescing (`??`) | Uses a fallback such as `"Not provided"` when a value is `null` or `undefined` |
| 3 | Displaying student information | Template literals (`` `${}` ``) | Builds readable strings from variables |
| 3B | Building a student report | `?.` + `??` + template literals | Prints a one-line report for a single student |
| 4 | Displaying multiple students | `for...of` loop | Goes through every item in an array |
| 4B | Generating reports automatically | `for...of` + template literals | Prints a report for every student |
| 5B | Student search feature | `Array.prototype.find()` | Returns the first student that matches a condition |
| 5C | Handling missing records | `.find()` + `if...else` | Shows a "not found" message when the search returns `undefined` |
| 6A | Filtering student records | `Array.prototype.filter()` | Returns a new array of every student aged 18 or older |
| 6B | Displaying filtered records | `.filter()` + `for...of` | Prints each matching student in a readable format |
| 6C | Handling empty filter results | `.filter()` + `.length` check | Shows "No eligible student found" when the filtered array is empty |
| 7A | Extracting student names | `Array.prototype.map()` | Turns an array of student objects into an array of names |
| 7B | Generating student reports | `.map()` + template literals | Turns each student object into a readable report string |
| 7C | Generating eligible student reports | Method chaining (`.filter().map()`) | Picks students aged 18 or older, then turns each one into a report string |
| 7D | Handling empty reports | Chaining + `.length` check | Shows "No students meet the eligibility requirements." when the chained result is empty |
| Practice | Inventory report | `.filter().map()` + `?.` + `??` | Keeps products with stock above 0 and prints each one with its supplier, or `"Unknown"` if there is none |

### Key snippets

**Safe access with a fallback value**
```js
pupils[1].guardian?.name ?? "Guardian information not available";
// → "Guardian information not available"
```

**Automatic report generation**
```js
for (const pupil of pupils) {
  console.log(
    `Student: ${pupil?.name} | Age: ${pupil?.age} | Guardian: ${pupil.guardian?.name ?? "Not provided"}`
  );
}
```

**Searching and handling a missing record**
```js
const searchName = "Yaw";
const locatedPupil = pupils.find((pupil) => pupil.name === searchName);

if (locatedPupil) {
  console.log(`Student Found: ${locatedPupil.name} | Age: ${locatedPupil.age}`);
} else {
  console.log(`Student ${searchName} was not found`);
}
```

**Filtering and handling an empty result**
```js
const minimumAge = 25;
const eligibleStudents = studs.filter((stud) => stud.age >= minimumAge);

if (eligibleStudents.length === 0) {
  console.log("No eligible student found");
} else {
  for (const stud of eligibleStudents) {
    console.log(`Student: ${stud.name} | Age: ${stud.age}`);
  }
}
```

**Transforming records with `.map()`**
```js
const studNames = studs.map((stud) => stud.name);
// → [ 'Ama', 'Kofi', 'Abena', 'Yaw', 'Akosua', 'Kwame' ]

const studentReports = studs.map((stud) => `Student: ${stud.name} | Age: ${stud.age}`);
// → [ 'Student: Ama | Age: 17', 'Student: Kofi | Age: 18', ... ]
```

**Chaining `.filter()` and `.map()`, and handling the edge case**
```js
const minAge = 18;
const eligibleStudentReports = studs
  .filter((stud) => stud.age >= minAge)
  .map((stud) => `Student: ${stud.name} | Age: ${stud.age}`);
// → [ 'Student: Kofi | Age: 18', 'Student: Yaw | Age: 20', 'Student: Akosua | Age: 19' ]

if (eligibleStudentReports.length === 0) {
  console.log("No students meet the eligibility requirements.");
} else {
  console.log(eligibleStudentReports);
}
```

**Combining everything: an inventory report with missing data**
```js
const inventoryReport = products
  .filter((product) => product.stock > 0)
  .map((product) =>
    `${product.name} | Stock: ${product.stock} | Supplier: ${product.supplier?.name ?? "Unknown"}`
  );
// → [ 'Laptop | Stock: 5 | Supplier: Dell', 'Mouse | Stock: 12 | Supplier: Unknown', ... ]
```

---

## Debugging assessment: faulty order processing system

[debugging-test.js](debugging-test.js) is part of a cumulative mastery assessment (Section 03, Question 05). A fictional store, KayTech Store, needs a report of all paid orders that shows each customer's name and order amount. The task was to review a junior developer's code, find the logical errors and fix them.

| # | Bug in the original code | Why it's wrong | Fix |
|---|--------------------------|----------------|-----|
| 1 | `.filter((order) => { order.paid === true; })` | A function body in curly braces needs `return`. Without it the callback returns `undefined`, so no order is kept and the array is always empty | Use an implicit return: `.filter((order) => order.paid === true)` |
| 2 | `${order.name}` | The order objects have no `name` property, so every report would say `undefined` | Use the real property: `${order.customer}` |
| 3 | `if (orderReports === [])` | `===` compares arrays by reference, not by contents, so a new `[]` is never equal to another array and the check is always `false` | Check the length: `orderReports.length === 0` |
| 4 | `console.log("No paid orders found.")` placed outside the `if` block | The message would print every time, even when there are paid orders | Move it inside the `if` branch |

**Corrected code**
```js
const paidOrders = orders.filter((order) => order.paid === true);

const orderReports = paidOrders.map((order) => {
  return `${order.customer} | Amount: GH₵${order.amount}`;
});

if (orderReports.length === 0) {
  console.log("No paid orders found.");
} else {
  console.log(orderReports);
}
// → [ 'Ama | Amount: GH₵500', 'Abena | Amount: GH₵800' ]
```

---

## Independent challenge: employee payroll report system

[employee-reports.js](employee-reports.js) is part of the same cumulative mastery assessment (Section 04, Question 06). This time there was no broken code to fix: the task was to build a payroll report for a fictional company, KayTech Solutions, from the business requirements alone.

**Requirements**
1. Keep only active employees.
2. Keep only employees earning at least the minimum salary (GH₵3000).
3. Read each employee's department name safely, because some records have no department, `department: null`, or an empty name.
4. Turn each eligible employee into a readable report line.
5. Show "No eligible employees found." when nobody qualifies.
6. Prove that the original employee data was not changed.

**Report logic**
```js
const activeEmployees = employees.filter((employee) => {
  return employee.active === true && employee.salary >= minimumSalary;
});

const minSalaryEmployees = activeEmployees.map(
  (activeEmployee) =>
    `${activeEmployee.name} | ${activeEmployee.department?.name ?? "Unassigned"} | GH₵${activeEmployee.salary}`,
);
```

**Data integrity test with snapshots**

A copy of the data is saved as a string before and after the report runs, and the two strings are compared:

```js
const snapshotBefore = JSON.stringify(employees);
// ...filter and map run here...
const snapshotAfter = JSON.stringify(employees);

console.log(`Original data preserved: ${snapshotBefore === snapshotAfter}`);
```

The data is turned into a string because `===` on two arrays only checks whether they are the same object in memory. A string records every value at that moment, so if any salary, name or department changed, the two strings would differ.

**Output**
```text
[
  'Ama |  | GH₵4500',
  'Yaw | Unassigned | GH₵3500',
  'Akosua | Unassigned | GH₵5200',
  'Kwame | IT | GH₵3000'
]
Original data preserved: true
```

Kofi is left out because he earns less than GH₵3000, and Abena because she is not active. Ama's department shows as blank because her department name is `""`, and `??` only replaces `null` and `undefined`.

---

## More assessment practice in debugging-test.js

After fixing the order report, I added more exercises to [debugging-test.js](debugging-test.js).

### 1. Paid orders of GH₵300 or more, in one chain
The order report is rewritten as one `.filter().map()` chain with a second condition. Yaw's order is paid but under GH₵300, so it's left out.
```js
const orderReports = orders
  .filter((order) => order.paid === true && order.total >= 300)
  .map((order) => `${order.customer} | GH₵${order.total}`);
// → [ 'Ama | GH₵500', 'Abena | GH₵800' ]
```

### 2. Premium products: two ways to write the same thing
Find in-stock products that cost GH₵500 or more.

- **Implementation A** uses a separate step for each part: `availableProducts`, then `premiumProducts`, then `productNames`. This makes it easy to `console.log()` each step while debugging.
- **Implementation B** does it all in one chain: `.filter((p) => p.inStock === true && p.price >= 500).map((p) => p.name)`. It's shorter, but there are no in-between results to inspect.

Both give `[ 'Laptop', 'Monitor', 'Webcam' ]`.

### 3. Predict the output: the missing `return` trap
```js
const numbers = [10, 20, 30, 40, 50];

const resultA = numbers.filter((number) => { number >= 30; });   // → []
const resultB = numbers.map((number) => { number * 2; });        // → [ undefined, undefined, undefined, undefined, undefined ]
const resultC = numbers
  .filter((number) => number >= 30)
  .map((number) => { number * 2; });                             // → [ undefined, undefined, undefined ]
```
Each callback uses curly braces with no `return`, so it returns `undefined`:
- `.filter()` treats `undefined` as `false`, so it keeps nothing.
- `.map()` puts `undefined` in every position, so the array keeps its length but loses its values.
- In `resultC`, the filter works because it has no braces, so it returns its result automatically. The `.map()` still breaks.

### 4. Technical interview: customer discount eligibility system
This is Section 06, Question 08E. Build a report of customers who qualify for a discount.

**Rules:** the customer must be active and must have spent at least GH₵3000. A missing or `null` membership shows as `"Standard"`. Show "No eligible customers found." if nobody qualifies. The original records must not change.

```js
const snapshotBefore = JSON.stringify(customers);

const activeCustomers = customers.filter((customer) => customer.active === true);
const minSpenders = activeCustomers.filter((customer) => customer.totalSpent >= minimumSpending);

const reports = minSpenders.map((customer) =>
  `Customer: ${customer.name} | Membership: ${customer.membership?.level ?? "Standard"} | Spent: GH₵${customer.totalSpent}`
);

if (reports.length === 0) {
  console.log("No eligible customers found.");
} else {
  console.log(reports);
}

const snapshotAfter = JSON.stringify(customers);
console.log(`Original data preserved: ${snapshotBefore === snapshotAfter}`);
```

**Output**
```text
[
  'Customer: Ama | Membership: Gold | Spent: GH₵4500',
  'Customer: Yaw | Membership: Standard | Spent: GH₵3500',
  'Customer: Akosua | Membership: Standard | Spent: GH₵6000',
  'Customer: Kwame | Membership: Bronze | Spent: GH₵3000'
]
Original data preserved: true
```
Kofi is left out because he spent less than GH₵3000, and Abena because she isn't active. Yaw has no `membership` field and Akosua's is `null`, so both show as `"Standard"`.

---

## Getting started

### Prerequisites
- [Node.js](https://nodejs.org/) version 14 or newer (needed for `?.` and `??`)

### Run it
```bash
git clone <your-repo-url>
cd "JavaScript Data Handling Fundamentals"
node student-records.js
```

### Expected output
```text
undefined
Mrs. Mensah
Guardian information not available
The MacBook Pro costs GHS 18000
Student: Kofi | Age: 18 | Guardian: Not provided
Dell
HP
Lenovo
Student: Ama | Age: 17 | Guardian: Mrs. Mensah
Student: Kofi | Age: 18 | Guardian: Not provided
Student: Abena | Age: 16 | Guardian: Mr. Owusu
Student Found: Abena | Age: 16
Student Yaw was not found
[
  { name: 'Kofi', age: 18 },
  { name: 'Yaw', age: 20 },
  { name: 'Akosua', age: 19 }
]
Student: Kofi | Age: 18
Student: Yaw | Age: 20
Student: Akosua | Age: 19
[
  { name: 'Kofi', age: 18 },
  { name: 'Yaw', age: 20 },
  { name: 'Akosua', age: 19 }
]
Filtering completed
Program finished
No eligible student found
[ 'Ama', 'Kofi', 'Abena' ]
[ 5000, 3000, 2000 ]
[ 'Ama', 'Kofi', 'Abena', 'Yaw', 'Akosua', 'Kwame' ]
[ 'Laptop costs GH₵5000', 'Phone costs GH₵3000' ]
[ 'Kofi earns GH₵3000', 'Ama earns GH₵4500' ]
[
  'Student: Ama | Age: 17',
  'Student: Kofi | Age: 18',
  'Student: Abena | Age: 16',
  'Student: Yaw | Age: 20',
  'Student: Akosua | Age: 19',
  'Student: Kwame | Age: 15'
]
[ 'Kofi', 'Yaw' ]
[
  'Student: Kofi | Age: 18',
  'Student: Yaw | Age: 20',
  'Student: Akosua | Age: 19'
]
0
No students meet the eligibility requirements.
[ 16, 22, 28 ]
[
  'Laptop | Stock: 5 | Supplier: Dell',
  'Mouse | Stock: 12 | Supplier: Unknown',
  'Keyboard | Stock: 8 | Supplier: Unknown',
  'Monitor | Stock: 3 | Supplier: '
]
```

---

## Project structure

```text
JavaScript Data Handling Fundamentals/
├── student-records.js   # All challenges, in order (1 → 7D), plus inventory practice
├── debugging-test.js    # Assessment: order report bug fix, premium products, missing-return quiz, customer discount system
├── employee-reports.js  # Assessment: payroll report with a data integrity check
└── README.md
```

---

## Roadmap

- [x] Optional chaining (`?.`)
- [x] Nullish coalescing (`??`)
- [x] Template literals
- [x] `for...of` loops
- [x] Searching with `.find()`
- [x] Handling missing search results
- [x] Selecting groups of students with `.filter()` (Lesson 6)
- [x] Handling empty filter results with `.length`
- [x] Transforming data with `.map()` (Lesson 7)
- [x] Chaining `.filter()` and `.map()` and handling empty results
- [x] Debugging assessment: fixing logical errors in an order processing system
- [x] Independent challenge: payroll report with a JSON snapshot integrity check
- [x] Technical interview practice: customer discount eligibility system
- [ ] Summarising data with `.reduce()`

---

## What I learned

- Real-world data is often incomplete, so code should expect missing fields and not crash.
- `?.` stops property access early when a value is `null` or `undefined`.
- `??` is safer than `||` for defaults because it keeps valid falsy values such as `0` and `""`.
- `.find()` returns `undefined` when nothing matches, so the result must be checked before it is used.
- `.filter()` always returns a new array, even an empty one, so check `.length` to handle the no-match case.
- A `for...of` loop over an empty array simply doesn't run, so without a check the user gets no feedback at all.
- `.map()` returns a new array of the same length and leaves the original array unchanged.
- `.map()` can change the shape of the data, for example turning objects into strings for reports, dropdowns or API responses.
- Array methods can be chained: `.filter()` picks the data first, then `.map()` shapes only what is left.
- An edge case is an unusual situation, such as nobody qualifying, and the program should still give the user clear feedback.
- `?.`, `??`, `.filter()` and `.map()` work together: filter the data, reshape it, and fill in missing values in one chain.
- `??` only replaces `null` and `undefined`, so an empty string such as `supplier: { name: "" }` still shows as blank. Choose `??` or `||` on purpose.
- An arrow function with curly braces needs an explicit `return`. Forgetting it is a silent bug: there's no error, just wrong results.
- Arrays are compared by reference, so `array === []` is always `false`. Use `.length === 0` to check for an empty array.
- Debugging means reading code carefully: check property names against the real data, and check that each line sits in the right block.
- Comparing `JSON.stringify()` snapshots taken before and after some code runs is a simple way to prove the original data was not changed.
- Checking `.length` only catches records being added or removed. A snapshot also catches changes to values inside a record, such as a different salary.
- `const` only stops a variable from being pointed at something new. The objects inside a `const` array can still be changed.
- Splitting a chain into named steps makes it easier to debug. One chain is shorter. Both give the same result.
- A missing `return` breaks `.filter()` and `.map()` differently: `.filter()` returns an empty array, while `.map()` returns an array full of `undefined`.

---

## Author

**Bless Kojo Dandzo**. Self-study as part of a full-stack software engineering learning path.

*The student names and phone numbers in this project are made up for practice.*
