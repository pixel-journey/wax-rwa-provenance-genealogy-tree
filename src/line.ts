/**
 * An owner list with no immediate repeat. Not a chain history.
 * No certificate is issued and nothing is stored on chain.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export type Line = { ok: false; reason: string } | { ok: true; hops: number };

export function lineage(owners: readonly string[]): Line {
  if (owners.length < 1 || owners.length > 12) return { ok: false, reason: "pass 1 to 12 owners" };
  for (let i = 0; i < owners.length; i += 1) {
    if (!NAME.test(owners[i])) return { ok: false, reason: `${owners[i]} is not an account` };
    if (i > 0 && owners[i] === owners[i - 1]) return { ok: false, reason: "an owner cannot follow itself" };
  }
  return { ok: true, hops: owners.length - 1 };
}

/** Last account on a valid line, or null when the line is refused. */
export function lastOwner(owners: readonly string[]): string | null {
  const row = lineage(owners);
  if (!row.ok) return null;
  return owners[owners.length - 1];
}

/** First account on a valid line, or null when the line is refused. */
export function firstOwner(owners: readonly string[]): string | null {
  const row = lineage(owners);
  if (!row.ok) return null;
  return owners[0];
}

/** True when the line is a single mint-to-holder hop (one name). */
export function isGenesisOnly(owners: readonly string[]): boolean {
  const row = lineage(owners);
  return row.ok && row.hops === 0;
}

/** True when hops is at least 1 (at least one transfer). */
export function hasTransfers(owners: readonly string[]): boolean {
  const row = lineage(owners);
  return row.ok && row.hops >= 1;
}

/** True when the same name appears non-adjacently (return visit). Adjacent repeats are still refused. */
export function hasReturnVisit(owners: readonly string[]): boolean {
  const row = lineage(owners);
  if (!row.ok) return false;
  const seen = new Set<string>();
  for (const name of owners) {
    if (seen.has(name)) return true;
    seen.add(name);
  }
  return false;
}

/** True when every name is unique. */
export function isStrictChain(owners: readonly string[]): boolean {
  const row = lineage(owners);
  if (!row.ok) return false;
  return new Set(owners).size === owners.length;
}
