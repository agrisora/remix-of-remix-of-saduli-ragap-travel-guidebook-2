// Native browser PDF keeps text selectable and uses the original image sources.
export async function prepareGuidebookPrint(root: HTMLElement): Promise<void> {
  await document.fonts.ready;
  await Promise.all(Array.from(root.querySelectorAll("img"), async (image) => {
    image.loading = "eager";
    await image.decode();
    if (image.naturalWidth === 0) throw new Error("Image unavailable");
  }));
  // Allow decoded images and loaded fonts to reach the rendered page.
  await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

export async function printGuidebook(root: HTMLElement, print: () => void = () => window.print()): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      prepareGuidebookPrint(root),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("Print preparation timed out")), 30000);
      }),
    ]);
    print();
  } finally {
    clearTimeout(timer);
  }
}