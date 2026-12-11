# Section 06 – Technical Interview

## Question 08E – Customer Discount Eligibility System

[question-08e-customer-discount-eligibility-system.js](question-08e-customer-discount-eligibility-system.js)

**Rules:** the customer must be active and must have spent at least GH₵3000. A missing or `null` membership shows as `"Standard"`. Show "No eligible customers found." if nobody qualifies. The original records must not change. This is checked with `JSON.stringify()` snapshots.

```text
[
  'Customer: Ama | Membership: Gold | Spent: GH₵4500',
  'Customer: Yaw | Membership: Standard | Spent: GH₵3500',
  'Customer: Akosua | Membership: Standard | Spent: GH₵6000',
  'Customer: Kwame | Membership: Bronze | Spent: GH₵3000'
]
Original data preserved: true
```

Kofi is left out because he spent less than GH₵3000, and Abena because she isn't active.
