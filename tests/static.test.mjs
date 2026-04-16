import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("html exposes the calculator controls required by the SPEC", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  for (const testId of [
    "fob-input",
    "exchange-rate",
    "landed-cost-multiplier",
    "head-office-margin",
    "distributor-margin",
    "price-result",
    "rate-source",
    "fob-error",
  ]) {
    assert.match(html, new RegExp(`data-testid="${testId}"`));
  }
});

test("html keeps the requested minimal copy and removes images", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /<h1 id="page-title">FOB 계산기<\/h1>/);
  assert.doesNotMatch(html, /<img\b/);
  assert.doesNotMatch(html, /Northpeak Pricing|FOB를 넣으면|환율과 마진/);
});

test("app script imports the live exchange-rate integration", async () => {
  const source = await readFile(new URL("../src/app.js", import.meta.url), "utf8");

  assert.match(source, /fetchUsdKrwRate/);
  assert.match(source, /실시간 환율 적용/);
});

test("vercel deployment config is present", async () => {
  const config = await readFile(new URL("../vercel.json", import.meta.url), "utf8");

  assert.match(config, /"version": 2/);
  assert.match(config, /"cleanUrls": true/);
});
