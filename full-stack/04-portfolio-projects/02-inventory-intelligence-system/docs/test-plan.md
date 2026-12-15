# Inventory Intelligence System — Test Plan

- **Phase:** 01 - Absolute Beginner
- **Module:** 06 - JavaScript Data Handling
- **Project:** 02 - Inventory Intelligence System
- **Stage:** 04 - Testing and Debugging
- **Challenge:** 4A - Test Design and Test Cases

## Task 4A.1 — Design test cases

| Test ID | Feature             | Test input                           | Expected result                                                                   | Testing type |
| ------- | ------------------- | ------------------------------------ | --------------------------------------------------------------------------------- | ------------ |
| TC-001  | Product search      | ID: 103                              | Keyboard, stock 0                                                                 | Positive     |
| TC-002  | Product search      | ID: 999                              | `.find()` returns `undefined`; displays `Product not found.`                      | Negative     |
| TC-003  | Low-stock filtering | Stock: 5, threshold: 5               | Product **is included** in `lowStockProducts`                                     | Boundary     |
| TC-004  | Low-stock filtering | Stock: 6, threshold: 5               | Product **is excluded** from `lowStockProducts`                                   | Boundary     |
| TC-005  | Supplier reporting  | Supplier name: `null`                | Report shows `Unknown Supplier`, with no crash or `null` in the text              | Edge case    |
| TC-006  | Inventory reporting | Empty products array                 | All counts are 0; empty-result messages display; no errors                        | Edge case    |
| TC-007  | Data integrity      | Product stock intentionally modified | `Data integrity check: FAILED` / `Original inventory records have been modified.` | Negative     |

## Task 4A.2

1. Successful scenarios only prove the program works when everything goes right. Real users and real data don't always behave that way. People search for IDs that don't exist, records arrive with missing suppliers, inventories can be empty, and values land exactly on limits. If you never test those cases, the first time they happen is in front of a customer, and the result could be a crash, wrong information or corrupted data.
2. If you decide what's correct **after** seeing the output, you'll tend to accept whatever the program printed as right. That's confirmation bias, and the test stops being a test.

## Challenge 4B - Boundary Values and Edge Cases

### Task 4B.1 - Boundary-Value Analysis

| Test ID | Stock | Threshold | Included? | Reason                                                                                                                                 |
| ------- | ----- | --------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| TC-008  | 0     | 5         | No        | Check A fails: 0 > 0 is false. Zero stock is out of stock, not low stock (lower boundary).                                             |
| TC-009  | 1     | 5         | Yes       | 1 > 0 and 1 <= 5 are both true. This is the smallest stock that counts as low (just inside the lower boundary).                        |
| TC-010  | 4     | 5         | Yes       | 4 > 0 and 4 <= 5 are both true. Just below the threshold.                                                                              |
| TC-011  | 5     | 5         | Yes       | 5 > 0 and 5 <= 5 are both true. Equal to the threshold counts because of <= (upper boundary).                                          |
| TC-012  | 6     | 5         | No        | Check B fails: 6 <= 5 is false. Just above the threshold.                                                                              |
| TC-013  | 1     | 0         | No        | Check B fails: 1 <= 0 is false. With a threshold of 0, no product can be both above 0 and at or below 0, so nothing is ever low stock. |
| TC-014  | -1    | 5         | No        | Check A fails: -1 > 0 is false. Invalid negative stock is safely rejected even though -1 <= 5 is true.                                 |

### Task 4B.2 - Practical Edge-Case Verification

#### Test A — Empty inventory

| Feature                   | Expected             | Actual            |
| ------------------------- | -------------------- | ----------------- |
| Product search            | Product not found    | Product not found |
| In-stock count            | 0                    | 0                 |
| Out-of-stock count        | 0                    | 0                 |
| Low-stock count           | 0                    | 0                 |
| Complete inventory report | []                   | []                |
| Restocking report         | Empty-result message | Correct message   |
| Category report           | Empty-result message | Correct message   |
| Data integrity            | PASSED               | PASSED            |
| Application execution     | No crash             | No crash          |

### Task 4B.3 - Defect Detection
