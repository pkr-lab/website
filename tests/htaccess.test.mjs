import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { Buffer } from "node:buffer";
import { test } from "node:test";

const htaccess = readFileSync(".htaccess", "utf8");
const policy = htaccess.match(/Content-Security-Policy-Report-Only "([^"]+)"/)[1];

test("Schutz-Header sind gesetzt", () => {
  for (const name of ["X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Strict-Transport-Security"]) {
    assert.match(htaccess, new RegExp(`Header always set ${name} `));
  }
});

test("CSP kennt alle fremden Ziele aus Seiten und Skripten", () => {
  const origins = new Set();
  for (const file of readdirSync("js")) {
    for (const [, encoded] of readFileSync(`js/${file}`, "utf8").matchAll(/atob\("([A-Za-z0-9+/=]+)"\)/g)) {
      origins.add(new URL(Buffer.from(encoded, "base64").toString()).origin);
    }
  }
  for (const file of readdirSync(".").filter((name) => name.endsWith(".html"))) {
    for (const [, url] of readFileSync(file, "utf8").matchAll(/<script[^>]+src="(https:\/\/[^"]+)"/g)) origins.add(new URL(url).origin);
  }
  assert.ok(origins.size >= 3);
  for (const origin of origins) assert.ok(policy.includes(origin), `${origin} fehlt in der CSP`);
});

test("Seiten enthalten keine ausführbaren Inline-Skripte", () => {
  for (const file of readdirSync(".").filter((name) => name.endsWith(".html"))) {
    assert.doesNotMatch(readFileSync(file, "utf8"), /<script>/, file);
  }
});
