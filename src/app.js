import { fetchUsdKrwRate } from "./exchangeRate.js";
import { DEFAULTS, calculateSalePrice, formatKrw } from "./pricing.js";

const elements = {
  form: document.querySelector("#calculator-form"),
  fobInput: document.querySelector("#fob-input"),
  exchangeRate: document.querySelector("#exchange-rate"),
  landedCostMultiplier: document.querySelector("#landed-cost-multiplier"),
  headOfficeMargin: document.querySelector("#head-office-margin"),
  distributorMargin: document.querySelector("#distributor-margin"),
  headOfficeValue: document.querySelector("#head-office-value"),
  distributorValue: document.querySelector("#distributor-value"),
  liveRateButton: document.querySelector("#live-rate-button"),
  priceResult: document.querySelector("#price-result"),
  formulaText: document.querySelector("#formula-text"),
  rateSource: document.querySelector("#rate-source"),
  fobError: document.querySelector("#fob-error"),
};

function readState() {
  return {
    fobUsd: Number(elements.fobInput.value),
    exchangeRate: Number(elements.exchangeRate.value),
    landedCostMultiplier: Number(elements.landedCostMultiplier.value),
    headOfficeCoefficient: Number(elements.headOfficeMargin.value),
    distributorCoefficient: Number(elements.distributorMargin.value),
  };
}

function render() {
  const state = readState();
  const result = calculateSalePrice(state);

  elements.headOfficeValue.textContent = state.headOfficeCoefficient.toFixed(2);
  elements.distributorValue.textContent = state.distributorCoefficient.toFixed(2);
  elements.formulaText.textContent =
    `(${state.fobUsd || 0} USD x ${state.exchangeRate || 0} x ` +
    `${state.landedCostMultiplier || 0}) / ` +
    `(${state.headOfficeCoefficient.toFixed(2)} x ${state.distributorCoefficient.toFixed(2)})`;

  if (!result.ok) {
    elements.fobError.textContent = result.errors[0];
    elements.priceResult.textContent = "-";
    return;
  }

  elements.fobError.textContent = "";
  elements.priceResult.textContent = formatKrw(result.roundedPrice);
}

async function applyLiveRate() {
  const originalText = elements.liveRateButton.textContent;
  elements.liveRateButton.disabled = true;
  elements.liveRateButton.textContent = "환율 확인 중";

  try {
    const { rate, provider } = await fetchUsdKrwRate();
    elements.exchangeRate.value = String(rate);
    elements.rateSource.textContent = `실시간 환율 적용: ${provider}`;
  } catch {
    elements.rateSource.textContent = `환율 API 연결 실패, 기본 환율 ${DEFAULTS.exchangeRate}원 사용`;
    elements.exchangeRate.value = String(DEFAULTS.exchangeRate);
  } finally {
    elements.liveRateButton.disabled = false;
    elements.liveRateButton.textContent = originalText;
    render();
  }
}

for (const input of [
  elements.fobInput,
  elements.exchangeRate,
  elements.landedCostMultiplier,
  elements.headOfficeMargin,
  elements.distributorMargin,
]) {
  input.addEventListener("input", render);
}

elements.liveRateButton.addEventListener("click", applyLiveRate);
elements.form.addEventListener("submit", (event) => event.preventDefault());

render();
