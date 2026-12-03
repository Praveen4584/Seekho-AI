import assert from "node:assert/strict";
import test from "node:test";
import { requestWithModelFallback } from "./llm.js";

test("retries a failed primary model with the configured fallback", async () => {
  let fallbackCalls = 0;
  const expected = { response: { text: () => "ok" } };
  const models = [
    { name: "primary", model: { generateContent: async () => { throw new Error("unavailable"); } } },
    { name: "fallback", model: { generateContent: async () => { fallbackCalls += 1; return expected; } } },
  ];

  const result = await requestWithModelFallback(models, "prompt");

  assert.equal(result, expected);
  assert.equal(fallbackCalls, 1);
});

test("reports failure when both configured models fail", async () => {
  const models = [
    { name: "primary", model: { generateContent: async () => { throw new Error("primary unavailable"); } } },
    { name: "fallback", model: { generateContent: async () => { throw new Error("fallback unavailable"); } } },
  ];

  await assert.rejects(
    requestWithModelFallback(models, "prompt"),
    /primary.*fallback.*fallback unavailable/,
  );
});
