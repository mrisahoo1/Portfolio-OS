import { test } from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import script from "../data/script.json" with { type: "json" };
import times from "../data/narration.json" with { type: "json" };
import levels from "../data/mouth.json" with { type: "json" };
import { chapters } from "../data/journey.ts";
import { tour } from "../data/host.ts";

test("Each journey chapter and alternate response has a timed voice track", () => {
  assert.equal(tour.length, chapters.length);
  assert.equal(script.length, 1 + chapters.length + 4);
  assert.equal(levels.length, script.length);
  assert.equal(times.length, script.length);
  for (const [n, lines] of script.entries()) {
    assert.equal(lines.length, times[n].length, "Caption count on track " + n);
    assert.equal(times[n][0], 0);
    assert.ok(
      statSync(new URL("../public/mj/" + n + ".mp3", import.meta.url)).size > 0,
    );
    assert.match(levels[n], /^[0-9a-f]+$/);
    times[n].forEach((t, i) => {
      if (i > 0) assert.ok(t > times[n][i - 1]);
      assert.ok(
        t < levels[n].length / 25,
        "Caption starts after the audio on track " + n,
      );
    });
  }
});

test("MJ grows through school, university and each job in order", () => {
  assert.deepEqual(
    chapters.slice(0, 10).map((chapter) => chapter.id),
    [
      "home",
      "school",
      "university",
      "mettl",
      "volkswagen",
      "library",
      "leadership",
      "latent",
      "snapwork",
      "momentum",
    ],
  );
});
