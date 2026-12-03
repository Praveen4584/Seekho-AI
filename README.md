# NotebookTutor

A Class 10 CBSE/NCERT maths tutoring prototype. Upload a photo of a question and your handwritten attempt; NotebookTutor transcribes the work, points out the first incorrect step, and helps you reason it out with small, adaptive hints. It deliberately withholds the corrected step and full solution.

## Run locally

Requirements: Node.js 20+ and a Gemini API key from Google AI Studio.

1. From this project folder, install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and add your key to `GEMINI_API_KEY`. For example, in PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   `GEMINI_MODEL` defaults to `gemini-3.8-flash`, and `GEMINI_FALLBACK_MODEL` defaults to `gemini-3.5-flash-lite`. If the primary model request fails, the server retries it with the fallback model. `PORT` defaults to `3001`. Keep `.env` private—it is ignored by Git.

3. Start the API and Vite client together:

   ```sh
   npm run dev
   ```

   Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API health check is at `http://localhost:3001/api/health`.

4. Verify the app:

   ```sh
   npm test
   npm run build
   ```

## How it works

- The browser sends the chosen image and language to `POST /api/analyze`. The server validates the upload, asks Gemini Vision to transcribe each step without correcting it, and validates the returned JSON (retrying once if malformed).
- The first incorrect step and its explanation are kept only in the server's in-memory session map. The API returns the question, transcription, first wrong step, and tutor message—never the hidden explanation or correct solution.
- When a mistake is found, the steps panel explains the likely error category and distinguishes valid earlier work from later steps that may depend on the first mistake. It gives a concept-level explanation without printing the corrected line or final answer.
- The tutor begins at hint level 1. Wrong or confused replies advance a four-level ladder: re-check the step, a guiding question, a worked parallel example, and tiny sub-steps. Confusion also asks the model to change explanation style. A correct reply ends tutoring and offers practice; continued difficulty after two tries at level 4 suggests asking a teacher.
- Gemini classifies replies separately from tutor wording. Resolved students get a fresh question on the same concept (slightly harder for quick learners), without an answer.
- Sessions live in server memory for up to two hours. Notebook images are sent to Gemini for analysis and are not persisted by this app.

## Manual test cases

See [`server/test-samples/README.md`](server/test-samples/README.md) for three sample scenarios and the behaviours to check.

## Demo

Demo video: [add demo video link]

## Example output

NotebookTutor is designed to recognise both a correct solution and the **first** place where a student's working goes off track. The result screen keeps the original question and each transcribed line visible, then adapts its feedback to the attempt.

### Correct working

<!-- Add the supplied correct-output screenshot as docs/screenshots/correct-working.png. -->

![Correct working result](docs/screenshots/correct-working.png)

For a correct attempt such as `2x + 5 = 11`, the app lists the student's steps (`2x = 11 - 5`, `2x = 6`, `x = 3`) and confirms that the working looks good. It then starts a friendly conversation and can offer a slightly more challenging question, without turning the result into a long solution dump.

### First-step feedback

<!-- Add the supplied incorrect-output screenshot as docs/screenshots/first-step-feedback.png. -->

![First incorrect step feedback](docs/screenshots/first-step-feedback.png)

When a student writes `2x = 11 + 5`, NotebookTutor marks only that first incorrect line and labels it “Let’s revisit.” The step-by-step feedback explains the idea behind the issue: moving a term across an equals sign requires the inverse operation so both sides stay equivalent. Later lines remain visible but are treated as needing a re-check because they depend on that first mistake.

The tutor then asks a small guiding question—rather than showing the corrected line or final answer—to help the student find and fix the error themselves. This keeps the feedback supportive and focused on understanding.

## Credits

- React and React DOM
- Vite and `@vitejs/plugin-react`
- Express, Multer, CORS, and dotenv
- Google Generative AI JavaScript SDK (`@google/generative-ai`)
- Node.js built-in test runner

## Known limitations

- A valid Gemini API key and network access to Google's model service are required; model availability, latency, and interpretation quality vary.
- Handwriting recognition is probabilistic. Retake the photo if any part is unclear; poor lighting, slanted pages, and dense notation can reduce accuracy.
- The tutor's safety depends on model instruction following. It is prompted not to provide the student's answer or corrected step, but generative output cannot be guaranteed perfectly.
- Sessions are in-memory and reset whenever the server restarts; this prototype has no accounts, database, or multi-instance session sharing.
- Uploads are limited to JPG, PNG, and WebP files up to 10 MB. The prototype has no OCR fallback or offline mode.

//change
