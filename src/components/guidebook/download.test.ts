import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { pdfCopy } from "./content";

describe("Guidebook direct download", () => {
  it("serves a real PDF at the download link", () => {
    const file = readFileSync(`${process.cwd()}/public${pdfCopy.url}`);
    expect(file.subarray(0, 5).toString()).toBe("%PDF-");
    expect(file.subarray(-1024).toString()).toContain("%%EOF");
  });
});