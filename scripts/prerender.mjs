// Writes each page's text into its built HTML, so it can be read without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const pages = {
  "dist/index.html": "/",
  "dist/socialsell-ai/index.html": "/socialsell-ai/",
  "dist/privacy/index.html": "/privacy/",
  "dist/404.html": "/404.html",
};
const slot = '<div id="root"></div>';

for (const [file, pathname] of Object.entries(pages)) {
  const html = await readFile(file, "utf8");
  if (!html.includes(slot)) throw new Error(`${file}: no empty root element to fill`);
  await writeFile(file, html.replace(slot, () => `<div id="root">${render(pathname)}</div>`));
  console.log(`prerendered ${file}`);
}
await rm("dist-ssr", { recursive: true });
