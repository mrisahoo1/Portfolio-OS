import { test } from "node:test";
import assert from "node:assert/strict";
import {
  allocate,
  assistantReply,
  rankManual,
  monthlyIncome,
} from "../lib/careerLab.ts";

test("monthly budget identifies infeasible constraints or conserves every rupee", () => {
  for (const locked of [true, false]) {
    for (const shock of [0, 12000, 19999]) {
      for (const weight of [0, 35, 100]) {
        const result = allocate(locked, 15000, shock, weight);
        if (result.shortfall) {
          assert.equal(result.shortfall, 2999);
        } else {
          assert.equal(
            Object.values(result).reduce((a, b) => a + b),
            monthlyIncome,
          );
        }
      }
    }
  }
});

test("each new request rechecks permissions", () => {
  assert.match(assistantReply("Asha", false).answer, /load test/);
  assert.match(assistantReply("Dev", true).answer, /load test/);
  assert.doesNotMatch(assistantReply("Dev", false).answer, /load test/);
});

test("retrieval uses synonyms and leaves unsupported requests ungrounded", () => {
  assert.match(rankManual("keep records")[0].title, /Retention/);
  assert.match(rankManual("report failed inspection")[0].title, /Reporting/);
  assert.equal(rankManual("team lunches")[0].score, 0);
});
