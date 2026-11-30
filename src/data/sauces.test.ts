import { describe, expect, it } from "vitest";
import {
  calculateCartSummary,
  computeJarChoreography,
  FREE_SHIPPING_THRESHOLD_CENTS,
  SAUCES,
} from "./sauces";

describe("computeJarChoreography", () => {
  it("clamps out-of-range scroll progress cleanly", () => {
    expect(computeJarChoreography(-0.5)).toEqual(computeJarChoreography(0));
    expect(computeJarChoreography(1.8)).toEqual(computeJarChoreography(1));
  });

  it("alternates jar X position across scroll chapters and rotates smoothly", () => {
    const start = computeJarChoreography(0);
    const beat1 = computeJarChoreography(0.25);
    const beat2 = computeJarChoreography(0.55);
    const end = computeJarChoreography(1);

    expect(start.x).toBe(0);
    expect(beat1.x).toBeGreaterThan(0.8);
    expect(beat2.x).toBeLessThan(-0.8);
    expect(end.rotY).toBeGreaterThan(start.rotY + 6);
  });
});

describe("calculateCartSummary", () => {
  it("unlocks free shipping at the 40€ threshold", () => {
    const first = SAUCES[0]!;
    const twoJars = calculateCartSummary([
      { id: first.id, name: first.name, subtitle: first.code, priceCents: first.priceCents, quantity: 2 },
    ]);
    expect(twoJars.subtotalCents).toBe(2980);
    expect(twoJars.hasFreeShipping).toBe(false);
    expect(twoJars.remainingForFreeShippingCents).toBe(FREE_SHIPPING_THRESHOLD_CENTS - 2980);

    const threeJars = calculateCartSummary([
      { id: first.id, name: first.name, subtitle: first.code, priceCents: first.priceCents, quantity: 3 },
    ]);
    expect(threeJars.hasFreeShipping).toBe(true);
    expect(threeJars.remainingForFreeShippingCents).toBe(0);
  });
});