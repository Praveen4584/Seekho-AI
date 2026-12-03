export function advanceTutor(session, verdict) {
  if (verdict === "correct") {
    session.status = "resolved";
    return { hintLevel: session.hintLevel, status: "resolved", fastLearner: session.hintLevel <= 2 };
  }

  if (verdict === "off_topic") {
    return { hintLevel: session.hintLevel, status: "continuing", fastLearner: false };
  }

  if (session.hintLevel < 4) {
    session.hintLevel += 1;
    return { hintLevel: session.hintLevel, status: "continuing", fastLearner: false };
  }

  // Two additional struggles at the final hint level trigger a human handoff.
  session.maxLevelStruggleTurns += 1;
  if (session.maxLevelStruggleTurns >= 2) {
    session.status = "escalated";
    return { hintLevel: 4, status: "escalated", fastLearner: false };
  }
  return { hintLevel: 4, status: "continuing", fastLearner: false };
}

