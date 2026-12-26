import assert from "node:assert/strict";
import { transformSync } from "esbuild";
import { insertion } from "../vscode_extension/insert.js";
import items from "../vscode_extension/media/catalog.json" with { type: "json" };
import * as kit from "ms-ui-kit";
assert.ok(items.length >= 60);
for (const item of items) {
  for (const [, name] of item.body.matchAll(/UI\.(\w+)/g))
    assert.ok(kit[name], name);
  const check = (code) => transformSync(code, { loader: "tsx" });
  check(insertion("", item).file);
  let text =
    '"use client";\nexport default function Page(){ return <main></main> }';
  for (let i = 0; i < 2; i++) {
    const { header, offset, tag, body } = insertion(text, item);
    text =
      text.slice(0, offset) +
      header +
      text.slice(offset).replace("</main>", tag + "</main>") +
      body;
    check(text);
    assert.ok(text.startsWith('"use client";'));
    assert.equal(text.split("ms-ui-kit/styles.css").length, 2);
  }
}
console.log(
  "Checked standalone and repeated insertion for",
  items.length,
  "components",
);
