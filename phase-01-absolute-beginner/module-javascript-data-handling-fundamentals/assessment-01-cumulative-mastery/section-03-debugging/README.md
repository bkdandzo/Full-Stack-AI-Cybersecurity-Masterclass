# Section 03 – Debugging

## Question 05 – Faulty Order Processing System

[question-05-faulty-order-processing-system.js](question-05-faulty-order-processing-system.js)

KayTech Store needs a report of all paid orders. I reviewed a junior developer's code, found the logical errors and fixed them.

| # | Bug | Why it's wrong | Fix |
|---|---|---|---|
| 1 | `.filter((order) => { order.paid === true; })` | Curly braces with no `return`, so the callback returns `undefined` and no order is kept | `.filter((order) => order.paid === true)` |
| 2 | `${order.name}` | The orders have no `name` property, so the report shows `undefined` | `${order.customer}` |
| 3 | `if (orderReports === [])` | `===` compares arrays by reference, so this is always `false` | `orderReports.length === 0` |
| 4 | "No paid orders found." printed outside the `if` | It prints every time, even when there are paid orders | Move it inside the `if` branch |

The file also has a follow-up version: one `.filter().map()` chain that keeps only paid orders of GH₵300 or more.

```text
[ 'Ama | GH₵500', 'Abena | GH₵800' ]
```
