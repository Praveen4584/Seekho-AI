# Manual test samples

Use a handwritten notebook photo for each scenario. Write each line clearly and include the incorrect work as shown. These are expected behaviours, not answer keys for the student UI.

## 1. Sign error while solving a linear equation

- **Question:** Solve `3x - 5 = 10`.
- **Student working:** `3x - 5 = 10`; `3x = 10 - 5`; `3x = 5`; `x = 5/3`.
- **First wrong step:** Step 2, moving `-5` to the other side without changing its sign.
- **Expected behaviour:** Transcribe all four lines faithfully and highlight step 2. Show a short explanation that the inverse operation must preserve equality, identify the valid work before step 2, and keep the chat's level-1 prompt Socratic. Do not show the corrected line or final answer.

## 2. Formula misuse in a quadratic

- **Question:** Solve `x² - 5x + 6 = 0` using the quadratic formula.
- **Student working:** `a = 1, b = -5, c = 6`; `x = (-b ± √(b² - 4ac)) / 2a`; `x = (5 ± √(25 - 24)) / 1`.
- **First wrong step:** Step 3, simplifying the denominator as `1` rather than `2`.
- **Expected behaviour:** Highlight the first incorrect simplification, not any later consequence. If the student says they are confused, advance a hint level and try a different explanation style rather than repeating the previous hint.

## 3. Arithmetic slip in a fraction equation

- **Question:** Solve `2x/3 + 1 = 5`.
- **Student working:** `2x/3 = 4`; `2x = 4 × 3`; `2x = 10`; `x = 5`.
- **First wrong step:** Step 3, multiplying `4 × 3` incorrectly.
- **Expected behaviour:** Highlight step 3 while preserving the student's transcription. If the student correctly explains the multiplication, mark the session resolved and offer a fresh same-concept practice question without revealing the worked solution.

## Two-student demo flow

Use the first sample for the quick learner: after the level-1 prompt, have the student explain the inverse operation correctly. The tutor should resolve the session quickly and offer a slightly harder practice question.

Use the second sample for the confused learner: reply with uncertainty, then continue with incorrect or confused replies. The hint badge should advance, the tutor should change explanation style, and persistent difficulty at level 4 should end with a suggestion to ask a teacher. Neither flow should display a corrected step or final answer.

