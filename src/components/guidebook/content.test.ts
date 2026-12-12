import { describe, expect, it } from "vitest";
import { trip } from "./content";

describe("Gathering offer", () => {
  it("offers the package for 45 pax", () => {
    expect(trip.participants).toBe("45 pax");
  });
  it("charges 50 million rupiah per package", () => {
    expect(trip.price).toBe("Rp 50.000.000");
    expect(trip.priceUnit).toBe("/ paket");
  });
});