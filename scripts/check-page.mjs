import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const page = await readFile(new URL("../.next/server/app/index.html", import.meta.url), "utf8");

test("the built homepage identifies the primary language and has a main landmark", () => {
  assert.match(page, /<html\b[^>]*\blang="de"/i);
  assert.match(page, /<main\b/i);
  assert.equal((page.match(/<h1\b/gi) || []).length, 1);
});

test("the built document exposes a title and summary before client hydration", () => {
  assert.match(page, /<title>[^<]+<\/title>/i);
  assert.match(page, /<meta\b(?=[^>]*name="description")(?=[^>]*content="[^"]+")[^>]*>/i);
  assert.match(page, /<meta\b(?=[^>]*property="og:title")(?=[^>]*content="[^"]+")[^>]*>/i);
});
