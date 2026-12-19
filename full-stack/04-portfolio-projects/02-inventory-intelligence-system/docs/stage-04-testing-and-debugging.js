// TOPIC: SOFTWARE TESTING
// STAGE 04: TESTING AND DEBUGGING

// What is software testing?
// Software testing is the process of checking whether an application behaves as expected under different conditions.

// Types of software testing
// Positive testing
// Checks whether the application works with valid inputs.
// Example: Searching for an existing product ID.

// Negative testing
// Checks how the application responds to invalid or unexpected conditions.
// Example: Searching for a nonexistent product ID.

// Boundary-value testing
// Checks values at and immediately around the limits of a condition.
// Example: Testing stock quantities around a low-stock threshold of 5.
// Edge-case testing

// Checks unusual conditions that developers might overlook.
// Example: An empty inventory array or missing supplier information.

// Regression testing
// Checks whether previously working functionality still works after code changes.
// Example: Confirming product searching still works after adding reporting features.

// Boundary-value analysis (BVA)
// Boundary-value analysis is a testing technique that focuses on values immediately below, at and immediately above a limit. Boundary testing helps us detect mistakes such as accidentally writing < instead of <=, or >= instead of >.
// These are common examples of off-by-one errors.

// Equivalence partitioning (EP)
// Equivalence partitioning means dividing possible inputs into groups that are expected to behave similarly.

// Task 4B.3 — Defect Detection
// Defect detection is the process of identifying mistakes that cause an application to behave differently from its requirements.

// Challenge 4C — Automated Testing
// Automated testing allows us to write code that tests other code.
// An assertion is a statement that checks whether an expected condition is true.

// A test runner manages individual tests, records their results and produces a summary.

// Here is the basic structure of a test:
// test("Addition should return 8", () => {
//     const actual = 5 + 3;

//     assert.strictEqual(actual, 8);
//   });

// The test() function receives two arguments:
// - A descriptive name explaining what is being tested.
// - A callback function containing the test logic.

// Challenge 4D.3 — Professional Bug Reporting
//1. What is a bug report?
// A bug report is a document describing a software problem clearly enough for another developer to reproduce, investigate and correct it. In professional software engineering, fixing a bug is not always enough. You also need to communicate what went wrong. Teams commonly manage bug reports using GitHub Issues, Jira and similar issue-tracking tools.

// 2. Structure of a professional bug report
/*
Section	Purpose
Title	Short description of the problem
Affected component	Where the problem occurs
Steps to reproduce	How another developer can observe the problem
Expected behaviour	What should happen
Actual behaviour	What happens instead
Root cause	What caused the problem
Resolution	How the problem was corrected
Verification	Evidence that the correction works
Business impact	How the problem affects users or the business 
*/
