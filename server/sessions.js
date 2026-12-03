import { randomUUID } from "node:crypto";

const sessions = new Map();
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;

export function createSession(data) {
  const sessionId = randomUUID();
  sessions.set(sessionId, {
    ...data,
    sessionId,
    hintLevel: 1,
    maxLevelStruggleTurns: 0,
    history: [],
    status: data.firstWrongStep === null ? "resolved" : "continuing",
    createdAt: Date.now(),
  });
  return sessionId;
}

export function getSession(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (Date.now() - session.createdAt > SESSION_TTL_MS) {
    sessions.delete(sessionId);
    return null;
  }
  return session;
}

export function addSessionMessage(session, role, content) {
  session.history.push({ role, content });
  if (session.history.length > 12) session.history.shift();
}

export function clearSessions() {
  sessions.clear();
}

