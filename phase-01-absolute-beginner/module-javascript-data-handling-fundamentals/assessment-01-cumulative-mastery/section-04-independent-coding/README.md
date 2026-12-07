# Section 04 – Independent Coding

## Question 06 – Employee Payroll Report System

[question-06-employee-payroll-report-system.js](question-06-employee-payroll-report-system.js)

There was no starter code: I built a payroll report for KayTech Solutions from the business requirements alone.

**Requirements:** keep active employees earning at least GH₵3000, read department names safely (some are missing, `null` or empty), format a report line for each employee, show "No eligible employees found." when nobody qualifies, and prove the original data was not changed.

**Data integrity check:** the data is saved with `JSON.stringify()` before and after the report runs, and the two strings are compared with `===`. Comparing the arrays themselves would only check whether they are the same object in memory, but strings record every value.

```text
[
  'Ama |  | GH₵4500',
  'Yaw | Unassigned | GH₵3500',
  'Akosua | Unassigned | GH₵5200',
  'Kwame | IT | GH₵3000'
]
Original data preserved: true
```

Ama's department shows as blank because her department name is `""`, and `??` only replaces `null` and `undefined`.
