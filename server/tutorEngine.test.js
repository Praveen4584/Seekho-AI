import assert from "node:assert/strict";
import test from "node:test";
import { advanceTutor } from "./tutorEngine.js";

test("resolves a quick learner without increasing their hint level", () => {
  const session = { hintLevel: 2, maxLevelStruggleTurns: 0, status: "continuing" };
  assert.deepEqual(advanceTutor(session, "correct"), {
    hintLevel: 2,
    status: "resolved",
    fastLearner: true,
  });
});

test("increases hints for wrong or confused replies and redirects off-topic replies", () => {
  const session = { hintLevel: 1, maxLevelStruggleTurns: 0, status: "continuing" };
  assert.equal(advanceTutor(session, "off_topic").hintLevel, 1);
  assert.equal(advanceTutor(session, "confused").hintLevel, 2);
  assert.equal(advanceTutor(session, "wrong").hintLevel, 3);
  assert.equal(advanceTutor(session, "wrong").hintLevel, 4);
});

test("escalates only after two further struggles at hint level four", () => {
  const session = { hintLevel: 4, maxLevelStruggleTurns: 0, status: "continuing" };
  assert.equal(advanceTutor(session, "confused").status, "continuing");
  assert.equal(advanceTutor(session, "wrong").status, "escalated");
  assert.equal(session.status, "escalated");
});

