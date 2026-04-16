import test from "node:test";
import assert from "node:assert/strict";

import {
  calculateSalePrice,
  formatKrw,
  roundToNearestThousand,
  validatePositiveNumber,
} from "../src/pricing.js";

test("calculates the default FOB sale price and rounds to 1,000 KRW", () => {
  const result = calculateSalePrice({
    fobUsd: 100,
    exchangeRate: 1400,
    headOfficeCoefficient: 0.7,
    distributorCoefficient: 0.7,
  });

  assert.equal(result.ok, true);
  assert.equal(Math.round(result.rawPrice), 371429);
  assert.equal(result.roundedPrice, 371000);
});

test("updates the price when margin coefficients change", () => {
  const result = calculateSalePrice({
    fobUsd: 100,
    exchangeRate: 1400,
    headOfficeCoefficient: 0.8,
    distributorCoefficient: 0.75,
  });

  assert.equal(result.ok, true);
  assert.equal(result.roundedPrice, 303000);
});

test("updates the price when the landed cost multiplier changes", () => {
  const result = calculateSalePrice({
    fobUsd: 100,
    exchangeRate: 1400,
    landedCostMultiplier: 1.5,
    headOfficeCoefficient: 0.7,
    distributorCoefficient: 0.7,
  });

  assert.equal(result.ok, true);
  assert.equal(Math.round(result.rawPrice), 428571);
  assert.equal(result.roundedPrice, 429000);
});

test("rejects invalid values before calculating", () => {
  const result = calculateSalePrice({
    fobUsd: 0,
    exchangeRate: 1400,
    headOfficeCoefficient: 0.7,
    distributorCoefficient: 0.7,
  });

  assert.equal(result.ok, false);
  assert.match(result.errors[0], /FOB/);
});

test("rejects an invalid landed cost multiplier", () => {
  const result = calculateSalePrice({
    fobUsd: 100,
    exchangeRate: 1400,
    landedCostMultiplier: 0,
    headOfficeCoefficient: 0.7,
    distributorCoefficient: 0.7,
  });

  assert.equal(result.ok, false);
  assert.match(result.errors[0], /보정계수/);
});

test("rounds values to the nearest 1,000 KRW", () => {
  assert.equal(roundToNearestThousand(371499), 371000);
  assert.equal(roundToNearestThousand(371500), 372000);
});

test("formats KRW without fractional digits", () => {
  assert.equal(formatKrw(371000), "₩371,000");
});

test("positive number validation accepts only finite positive numbers", () => {
  assert.equal(validatePositiveNumber(1, "값"), "");
  assert.match(validatePositiveNumber(-1, "값"), /0보다 큰/);
  assert.match(validatePositiveNumber(Number.NaN, "값"), /0보다 큰/);
});
