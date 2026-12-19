# FullStack Engineering Masterclass

Central learning repository. Original code preserved.

## Resume here

**December 19, 2026 · [Inventory Intelligence System](04-portfolio-projects/02-inventory-intelligence-system/README.md) · Stage 04 · Challenge 4D.4**

Stage 04 (testing and debugging) stands at 19/20, and the project total is 73/100. The next task is 4D.4, final regression verification.

The latest work covers defect investigation (4D.2) and bug reporting (4D.3). Swapping `&&` for `||` in the [category filter](04-portfolio-projects/02-inventory-intelligence-system/inventory-utils.js) made 2 of the 10 [automated tests](04-portfolio-projects/02-inventory-intelligence-system/inventory.test.js) fail. After the fix, **all 10 pass**. The investigation is written up in [BUG-001](04-portfolio-projects/02-inventory-intelligence-system/docs/bug-report-01-category-filter.md).

The [course checkpoint](PROGRESS.md#2026-12-19-stage-04-marks) has the full marks and explains why independent testing mastery is still pending.

- [Learning sequence and testing prerequisites](00-course-management/roadmap/EXPANDED-TOPIC-INDEX.md)
- [Assessment rules and evidence labels](01-phase-1-foundations/06-javascript-data-handling/03-assessments/README.md)
- [Career readiness](00-course-management/career-readiness/README.md)

## How each lesson works

Start with a small project feature and a short check of what the learner already knows. Group related ideas into short blocks. Use plain high-school language, a familiar analogy and a practical exercise. Fix specific gaps before harder work and skip drills once mastery is clear. Mix debugging and interview questions into the project. Pause at each mastery check and wait for the learner's response before evaluating or moving on.

Give a copy-ready VS Code header with the actual lesson or challenge and repository path. For example, when reviewing earlier work:

```js
// Phase 1 — Foundations
// Module 06 — JavaScript Data Handling
// Topic — Automated testing
// Challenge 4C.3 — Reusable inventory functions
// File — full-stack/04-portfolio-projects/02-inventory-intelligence-system/inventory-utils.js
```

Grow GitHub projects in every phase. Keep code readable, explain engineering decisions, document how to run each feature and add tests as skills grow. Describe beginner work as learning projects.

## Course links

- [Foundations](01-phase-1-foundations/)
- [Current JavaScript module](01-phase-1-foundations/06-javascript-data-handling/)
- [Portfolio projects](04-portfolio-projects/)
- [Progress](PROGRESS.md)
- [Migration and audit](00-course-management/MIGRATION.md)
