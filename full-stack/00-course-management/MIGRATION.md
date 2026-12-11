# Migration and audit

25 original working-tree files preserved byte-for-byte. See file-map.csv for paths and SHA-256 checksums. macOS archive metadata excluded. Git metadata relocated from nested repository to master root; current branch: master. Git object check exit code: 0. No commit or push performed.

Extract beside the original, not over it. Open the new root in VS Code. Run `git status`, `git log -5 --oneline`, and `git remote -v` locally. Review existing staged changes before staging the reorganization. Do not force push. Original README files are unchanged and some links or status descriptions are outdated; use root README and PROGRESS.md for current navigation.

Missing from uploaded working tree: standalone Student Records Explorer, standalone assessment sections 1, 2, 5, early networking/HTTP/JSON exercises, separate test file. These are recovery or future-work items, not completed submissions. Challenge 3C starter is present. No code solutions fabricated.

Future module folders are proposed organization, not evidence of completion.

## Branch recovery (2026-12-11)

- `Student-records-explorer` branch: `student-records.js` and `README.md` restored byte-for-byte into `04-portfolio-projects/01-student-records-explorer/`. The README's run path and structure were updated for the new location. Output verified against the README's expected output.
- `Debugging-Tests` branch: no move needed. `debugging-test.js` is fully covered by Section 03 Question 05, Section 06 Question 08E and `practice/08-assessment-practice.js`. `employee-reports.js` is identical to Section 04 Question 06.

## Topic placement refinement

Seven original exercises moved into individual topic folders; cumulative practice moved into assessment practice. Original contents unchanged. See updated file-map.csv and exercise index. No commit or push performed.
