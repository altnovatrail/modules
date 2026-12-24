// A scene of picture-kit as the PNG a module carries: picture-kit draws the SVG, and resvg-js
// rasterises it at twice its size on a white ground with the pinned font alone, so that the bytes
// do not depend on the fonts of the machine that draws. The module format takes no SVG, and the
// model that reads a learner's work reads none.

import { noto, render, type Say } from "@altnovatrail/picture-kit";
import { Resvg, type ResvgRenderOptions } from "@resvg/resvg-js";
import { FAMILY, FONT_FILES } from "./fonts.ts";

/** How many pixels of the PNG a unit of the SVG is. */
export const ZOOM = 2;

export type Picture = {
  /** The PNG file's bytes. */
  png: Buffer;
  /** Its size in pixels: the SVG's own size times ZOOM, rounded. */
  width: number;
  height: number;
  /** picture-kit's words for the picture, its text alternative. */
  alt: string;
  /** The SVG the PNG is rasterised from. */
  svg: string;
};

/** The options of every rasterisation. */
export const OPTIONS: ResvgRenderOptions = {
  fitTo: { mode: "zoom", value: ZOOM },
  background: "#ffffff",
  font: {
    loadSystemFonts: false,
    fontFiles: [...FONT_FILES],
    defaultFontFamily: FAMILY,
    sansSerifFamily: FAMILY,
  },
  logLevel: "off",
};

/** An SVG document as PNG, by OPTIONS. */
export function rasterise(svg: string): { png: Buffer; width: number; height: number } {
  const image = new Resvg(svg, OPTIONS).render();
  return { png: image.asPng(), width: image.width, height: image.height };
}

/**
 * A scene drawn as PNG, in the language and for the sheet say names, English and a wide one by
 * default. picture-kit checks it first and throws its SceneError, with every problem, for a scene its
 * kind refuses.
 */
export function draw(scene: unknown, say?: Say): Picture {
  const { svg, alt } = render(scene, noto, say);
  return { ...rasterise(svg), alt, svg };
}
