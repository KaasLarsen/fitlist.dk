import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { estimateKcal } from "./calories";

describe("estimateKcal", () => {
  it("regner MET × vægt × timer", () => {
    assert.equal(estimateKcal("loebebaand", "moderat", 80, 30), 320);
  });

  it("afviser vægt og tid uden for intervallet", () => {
    assert.equal(estimateKcal("romaskine", "let", 39, 30), null);
    assert.equal(estimateKcal("romaskine", "let", 80, 4), null);
  });
});
