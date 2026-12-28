import test from "node:test";
import assert from "node:assert/strict";
import {
  available,
  advance,
  initialLedger,
  matchOpenings,
  retrieve,
  reconcile,
} from "../lib/projectDemos.ts";

test("stock changes atomically and expires only A's reservation", () => {
  let state = initialLedger;
  const counts = [available(state)];
  for (let i = 0; i < 4; i++) {
    state = advance(state, 4, 2);
    counts.push(available(state));
  }
  assert.deepEqual(counts, [5, 1, 1, 5, 3]);
});

test("a successful B request is idempotent for every quantity pair", () => {
  for (let a = 1; a <= 8; a++)
    for (let b = 1; b <= 8; b++) {
      let state = initialLedger;
      for (let i = 0; i < 4; i++) {
        state = advance(state, a, b);
        assert.ok(available(state) >= 0);
      }
      assert.equal(available(state), b <= 5 ? 5 - b : 5);
    }
});

test("a change of query affects lexical rank, and every ranking is sorted", () => {
  assert.equal(retrieve("vector similarity").BM25[0].id, 0);
  assert.equal(retrieve("grounded answer evidence").BM25[0].id, 3);
  for (const list of Object.values(retrieve("query overlap"))) {
    assert.equal(new Set(list.map((item) => item.id)).size, 4);
    assert.ok(list.every(({ score }, i) => !i || score <= list[i - 1].score));
  }
});

test("a different skill reverses job rank unless the reader merged both records", () => {
  assert.equal(matchOpenings(false, "SQL")[0].id, "AD42");
  assert.equal(matchOpenings(false, "PyTorch")[0].id, "PK81");
  assert.equal(matchOpenings(true, "SQL")[0].id, "AD42 + PK81");
});

test("statement replays are ignored and separate tea purchases retained", () => {
  assert.equal(reconcile(1, true).total, 440);
  assert.deepEqual(reconcile(2, true), {
    tea: 160,
    books: 280,
    total: 440,
    duplicates: 5,
  });
  assert.equal(reconcile(2, false).total, 360);
});
