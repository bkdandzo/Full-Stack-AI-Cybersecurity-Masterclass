# Course progress

Last updated 2026-12-19. This is the authoritative full-stack learning checkpoint.

Phase 1 (Foundations), Module 06 (JavaScript Data Handling), Assessment 01, Section 07. Project 02 is the Inventory Intelligence System. Stage 03 is complete, assessed at 30/30. Stage 04 is in progress, with 19/20 earned so far. Continue with **Stage 04, Challenge 4D.4 — Final Regression Verification**. The [latest entry](#2026-12-19-stage-04-marks) takes precedence over earlier resume points.

## Recorded assessment results

The marks below come from the course conversation and were confirmed in the ChatGPT reconciliation on 2026-12-11. The Challenge 3C, Challenge 3D and Stage 03 marks come from the ChatGPT assessment supplied on 2026-12-14.

- Cumulative assessment, Sections 1–6 — 87/100.
- Inventory project — requirements 14.5/15, planning 9.5/10, Challenge 3A 8/8, Challenge 3B passed with 8/8, Challenge 3C 8/8 (3C.1 3/3, 3C.2 2/2, 3C.3 2/2, 3C.4 1/1), Challenge 3D 6/6 (3D.1 3/3, 3D.2 2/2, 3D.3 1/1). Stage 03 total 30/30.
- Project score on 2026-12-14 — 54/100 overall, with 54/55 points earned on assessed work (14.5 + 9.5 + 30).
- Current project score — 73/100 overall, with 73/74 points earned on assessed work. Stage 04 adds 19 marks. [Breakdown](#2026-12-19-stage-04-marks)

## Local evidence and remaining work

- Commit `be213a9` includes three Challenge 3C reports covering the full inventory, low stock and category availability. [Inventory source](04-portfolio-projects/02-inventory-intelligence-system/inventory.js)
- Commit `5d8fb7d` adds the Challenge 3D inventory summary and before/after data integrity check. On 2026-12-14 the check printed `PASSED` on the original data and `FAILED` on a temporary copy with one stock value changed.
- Commit `87cfd81` (2026-12-15) adds the Stage 04 [test plan](04-portfolio-projects/02-inventory-intelligence-system/docs/test-plan.md) and the first automated tests. It covers 4A: test cases TC-001 to TC-007. It covers 4B.1: the low-stock boundary table, TC-008 to TC-014. It covers 4B.2: the empty-inventory run. And it covers 4C.1–4C.2: three low-stock boundary tests in [inventory.test.js](04-portfolio-projects/02-inventory-intelligence-system/inventory.test.js) using `node:test`. Task 4B.3, defect detection, has a heading and definition only.
- Commit `efc0f51` (2026-12-16), Task 4C.3, moves the low-stock rule into `isLowStock()` in [inventory-utils.js](04-portfolio-projects/02-inventory-intelligence-system/inventory-utils.js). `inventory.js` and the tests now both use it. On 2026-12-16 `node --test` passed 3 of 3, and `inventory.js` reported 4 low-stock products at threshold 5.
- Mistakes recorded on 2026-12-16, from the terminal history and the learner's confirmation. During the refactor, the low-stock count dropped from 4 to 3 at threshold 5 while the tests still passed. Later, the "stock equal to threshold" test failed with `ERR_ASSERTION`. Both were real bugs, and the learner fixed both. The exact cause of each was not recorded. Lesson: tests must call the code the app actually runs.
- Stage 04 work is not yet assessed.
- Earlier threshold and category retests remain outstanding. Continue with testing, refactoring, documentation, and technical defence, then the `reduce` lesson.
- Preserve credit recorded in the course conversation where a standalone submission is missing. [Migration record](00-course-management/MIGRATION.md)

## 2026-12-18 Stage 04 clarification

Codex checked the local files against the December 18 policy update. This entry takes precedence for navigation. The December 16 record above remains intact.

**Resume Phase 1, Module 06, Assessment 01, Section 07 — Practical Engineering Assignment.** Project 02, Inventory Intelligence System, Stage 04 (Testing and Debugging). The course update reports 4D.1 pending. The local test plan ends at the 4B.3 heading and the working files include 4C.4. Confirm the original 4D.1 brief and the disposition of 4B.3 before assigning work. Keep earlier threshold and category retests open.

**Grades.** Both sources agree on 87/100 for Sections 1–6. The local record shows 54/100 overall (54/55 assessed), with Stage 04 ungraded. The update reports 69/100 (69/70 assessed), including 15/20 for Stage 04. No local marking record confirms those later figures. Preserve the original scores pending evidence.

**Testing — Assisted practice, independent mastery pending.** The learner reported help from ChatGPT and Claude on some testing answers and limited confidence. The extent of help is unknown. Codex ran `node --test inventory.test.js` in the project with Node.js v24.18.0. All seven tests passed. This verifies the current run only.

Finish the original Inventory requirements with guided support as needed, including refactoring, documentation and technical defence. Then check prerequisites for `.reduce()` and continue manual checks. Follow the [testing sequence](00-course-management/roadmap/EXPANDED-TOPIC-INDEX.md) and record a fresh independent retest separately.

## 2026-12-19 Stage 04 defect investigation and bug report

Recorded by Claude Code from the local files. The learner committed and pushed the work below in `5c51e66` (2026-12-19). Earlier entries remain intact, and the resume point and open items from December 18 still apply.

- **4D.2, defect investigation.** The learner replaced `&&` with `||` in `getAvailableCategoryProducts()` as a controlled experiment, then restored `&&`. The defective version is kept as a comment in [inventory-utils.js](04-portfolio-projects/02-inventory-intelligence-system/inventory-utils.js).
- **4D.3, professional bug reporting.** The learner's notes on bug report structure are in [stage-04-testing-and-debugging.js](04-portfolio-projects/02-inventory-intelligence-system/docs/stage-04-testing-and-debugging.js). The report itself is [BUG-001](04-portfolio-projects/02-inventory-intelligence-system/docs/bug-report-01-category-filter.md). It is written and awaiting review.
- **Verification.** Claude Code ran `node --test inventory.test.js` with Node.js v24.18.0. The current code passed 10 of 10. A separate copy with the `||` defect passed 8 and failed 2: the Accessories filter test and the no-match category test. Both results match the bug report.
- **Evidence label.** The bug report describes the work as guided practice. Independent testing mastery remains pending.
- **Still open.** Task 4B.3 has only a heading in the test plan. The three 4D.1 tests still need comparing with the original brief. Stage 04 remains ungraded in the local record.

## 2026-12-19 Stage 04 marks

Source: ChatGPT assessment record dated 2026-12-19, supplied by the learner. Claude Code recorded the marks and did not grade the work. This entry replaces the earlier "not yet assessed", "ungraded" and "still open" notes for Stage 04.

| Challenge | Marks | Assessed |
|---|---|---|
| 4A – Test planning | 4/4 (4A.1 3/3, 4A.2 1/1) | 2026-12-15 |
| 4B – Manual testing and defect detection | 5/5 (4B.1 2/2, 4B.2 2/2, 4B.3 1/1) | 2026-12-15 |
| 4C – Automated testing | 6/6 (4C.1 1/1, 4C.2 1/1, 4C.3 2/2, 4C.4A 1/1, 4C.4B 1/1) | 2026-12-15 to 2026-12-18 |
| 4D – Debugging and regression testing | 4/5 (4D.1 1/1, 4D.2 2/2, 4D.3 1/1, 4D.4 not assessed) | 2026-12-18 to 2026-12-19 |
| **Stage 04 so far** | **19/20** | 1 mark outstanding |

**Earlier 15/20 figure.** It matches the marks for 4A, 4B and 4C (4 + 5 + 6), before any 4D marks were added.

**Local checks by Claude Code.** The marks add up to 19/20 and 73/100. The three 4D.1 tests use the inputs and expected results in the recovered brief. All 10 tests pass. BUG-001 is saved and committed. The 4B.3 answers are not in the [test plan](04-portfolio-projects/02-inventory-intelligence-system/docs/test-plan.md), which has only the heading, so that mark rests on the assessment record.

**Corrections made during the work**

- 4B.1 scored 1.75/2 at first and 2/2 after reinforcement. Leaving a negative stock value out of a report does not validate or correct the record.
- 4C.3: the tests first imported `isLowStock()` without using it.
- 4D.1: the first expected result for negative stock was wrong.
- 4D.3: the learner needed help describing the direction of the operator change in the reproduction steps.

**Mastery.** Test planning is demonstrated. Boundary analysis is practised and reinforced. Automated testing, defect investigation, regression testing and bug reporting are guided or assisted practice. Independent mastery of automated testing is pending reassessment.

**Next.** Complete 4D.4, then Stages 05 to 07. Earlier threshold and category retests stay open because the assessment record does not mention them.
