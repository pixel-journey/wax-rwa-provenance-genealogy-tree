import { describe, expect, it } from "vitest";
import {
  firstOwner,
  hasReturnVisit,
  hasTransfers,
  isGenesisOnly,
  isStrictChain,
  lastOwner,
  lineage,
} from "./line";

describe("lineage flags", () => {
  it("tracks hops and refuses adjacent repeats", () => {
    expect(lineage(["alice", "bob", "carol"])).toEqual({ ok: true, hops: 2 });
    expect(lastOwner(["alice", "bob", "carol"])).toBe("carol");
    expect(firstOwner(["alice", "bob", "carol"])).toBe("alice");
    expect(isGenesisOnly(["alice"])).toBe(true);
    expect(hasTransfers(["alice", "bob"])).toBe(true);
    expect(isStrictChain(["alice", "bob", "carol"])).toBe(true);
    expect(hasReturnVisit(["alice", "bob", "alice"])).toBe(true);
    expect(lineage(["alice", "alice"]).ok).toBe(false);
  });
});
