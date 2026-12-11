# Exercises

Practice code from lessons, numbered in course order, e.g. `01-array-basics.js`.

Lessons 01–07 together make up **Project 01 – Student Records Explorer**: a set of student records (some with missing guardian details) that each lesson works with in a new way. Every file runs on its own with `node <file>`.

| File | Lesson | Concepts |
|---|---|---|
| [01-optional-chaining.js](01-optional-chaining.js) | 1 – Accessing nested data | `?.` |
| [02-nullish-coalescing.js](02-nullish-coalescing.js) | 2 – Handling missing information | `??` fallback values |
| [03-template-literals.js](03-template-literals.js) | 3, 3B – Displaying student information | Template literals, one-line student report |
| [04-for-of-loops.js](04-for-of-loops.js) | 4, 4B – Displaying multiple students | `for...of`, a report for every student |
| [05-find.js](05-find.js) | 5B, 5C – Student search | `.find()`, handling a student who isn't found |
| [06-filter.js](06-filter.js) | 6A–6C – Filtering records | `.filter()`, checking `.length` for empty results |
| [07-map-and-chaining.js](07-map-and-chaining.js) | 7A–7D – Transforming records | `.map()`, `.filter().map()` chains, edge cases, inventory report practice |
| [08-assessment-practice.js](08-assessment-practice.js) | Assessment 01 practice | Two implementations of the same logic, `??` keeping `0`, the missing `return` trap |

## What I learned

- Real-world data is often incomplete, so code should expect missing fields and not crash.
- `??` only replaces `null` and `undefined`, so it keeps valid values like `0`. An empty string `""` also stays, so choose `??` or `||` on purpose.
- `.find()` returns `undefined` when nothing matches, so check the result before using it.
- `.filter()` always returns a new array, even an empty one, so check `.length` to handle the no-match case.
- `.map()` returns a new array of the same length and leaves the original unchanged.
- Chaining: `.filter()` picks the data first, then `.map()` shapes only what is left.
- An arrow function with curly braces needs an explicit `return`. Without it, `.filter()` gives `[]` and `.map()` gives an array of `undefined`, with no error.
