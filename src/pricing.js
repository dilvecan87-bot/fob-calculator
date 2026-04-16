export const DEFAULTS = Object.freeze({
  fobUsd: 100,
  exchangeRate: 1400,
  headOfficeCoefficient: 0.7,
  distributorCoefficient: 0.7,
  landedCostMultiplier: 1.3,
});

export function roundToNearestThousand(value) {
  return Math.round(value / 1000) * 1000;
}

export function validatePositiveNumber(value, label) {
  if (!Number.isFinite(value) || value <= 0) {
    return `${label}은 0보다 큰 숫자로 입력해주세요.`;
  }

  return "";
}

export function calculateSalePrice({
  fobUsd,
  exchangeRate,
  headOfficeCoefficient,
  distributorCoefficient,
  landedCostMultiplier = DEFAULTS.landedCostMultiplier,
}) {
  const errors = [
    validatePositiveNumber(fobUsd, "FOB"),
    validatePositiveNumber(exchangeRate, "환율"),
    validatePositiveNumber(headOfficeCoefficient, "본사마진 계수"),
    validatePositiveNumber(distributorCoefficient, "유통마진 계수"),
    validatePositiveNumber(landedCostMultiplier, "보정계수"),
  ].filter(Boolean);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const rawPrice =
    (fobUsd * exchangeRate * landedCostMultiplier) /
    (headOfficeCoefficient * distributorCoefficient);

  return {
    ok: true,
    rawPrice,
    roundedPrice: roundToNearestThousand(rawPrice),
  };
}

export function formatKrw(value) {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(value);
}
