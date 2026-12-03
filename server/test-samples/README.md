# Manual test samples

Use a handwritten notebook photo for each scenario. Write each line clearly and include the incorrect work as shown. These are expected behaviours, not answer keys for the student UI.

## 1. Sign error while solving a linear equation

- **Question:** Solve `3x - 5 = 10`.
- **Student working:** `3x - 5 = 10`; `3x = 10 - 5`; `3x = 5`; `x = 5/3`.
- **First wrong step:** Step 2, moving `-5` to the other side without changing its sign.
- **Expected behaviour:** Transcribe all four lines faithfully, highlight step 2, classify it as a sign error, and start with a level-1 prompt that only points the student back to that step.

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

