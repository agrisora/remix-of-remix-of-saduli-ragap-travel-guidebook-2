import { afterEach, describe, expect, it, vi } from "vitest";
import { printGuidebook } from "./print";

afterEach(() => vi.restoreAllMocks());

function setup(fonts: Promise<unknown>, decode: () => Promise<void>) {
  Object.defineProperty(document, "fonts", { configurable: true, value: { ready: fonts } });
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    callback(0);
    return 0;
  });
  const root = document.createElement("div");
  const image = document.createElement("img");
  Object.defineProperty(image, "decode", { value: decode });
  Object.defineProperty(image, "naturalWidth", { value: 1600 });
  root.append(image);
  return root;
}

describe("Guidebook PDF readiness", () => {
  it("waits for fonts and original photos before opening print", async () => {
    let finishFonts: (() => void) | undefined;
    let finishPhoto: (() => void) | undefined;
    const fonts = new Promise<void>((resolve) => { finishFonts = resolve; });
    const photo = new Promise<void>((resolve) => { finishPhoto = resolve; });
    const decode = vi.fn(() => photo);
    const root = setup(fonts, decode);
    const print = vi.fn();
    const pending = printGuidebook(root, print);
    expect(print).not.toHaveBeenCalled();
    expect(decode).not.toHaveBeenCalled();
    finishFonts?.();
    await Promise.resolve();
    expect(decode).toHaveBeenCalledOnce();
    expect(print).not.toHaveBeenCalled();
    finishPhoto?.();
    await pending;
    expect(print).toHaveBeenCalledOnce();
    expect(root.querySelector("img")?.loading).toBe("eager");
  });

  it("does not print an incomplete guidebook when a photo fails", async () => {
    const root = setup(Promise.resolve(), () => Promise.reject(new Error("Photo failed")));
    const print = vi.fn();
    await expect(printGuidebook(root, print)).rejects.toThrow("Photo failed");
    expect(print).not.toHaveBeenCalled();
  });
});