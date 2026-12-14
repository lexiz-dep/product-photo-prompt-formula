// One reusable product-photo prompt formula: fill the slots, keep the defaults.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `Fill brackets; CAPS = default.
"Studio e-commerce photo of [PRODUCT, material/color] on [SURFACE: MATTE ACRYLIC], [BACKGROUND: SOFT WHITE] seamless, [ANGLE: 45-degree HERO/straight-on/top-down], [LENS: 85MM F/8, label tack-sharp], [LIGHT: BIG SOFTBOX UPPER-LEFT + bounce card right, one soft shadow lower-right], [PROP: NONE/one scale prop], [STYLE: PREMIUM CATALOG, true color, no text/watermark/hands/duplicate], square crop, product 70% of frame, faint base reflection, clean cutout edges."
Example: matte-black earbuds case on wet slate, charcoal seamless, 45-degree hero, 85mm f/8, softbox upper-left, soft shadow lower-right, one green leaf, premium catalog, square, 70% frame.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", formula + "\n", "utf8");
console.log(formula);
