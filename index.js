const API_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const FALLBACK_API_URL =
  "https://latest.currency-api.pages.dev/v1/currencies";


const currencies = {
  AED: "AE",
  AFN: "AF",
  ALL: "AL",
  AMD: "AM",
  ANG: "CW",
  AOA: "AO",
  ARS: "AR",
  AUD: "AU",
  AZN: "AZ",
  BAM: "BA",
  BBD: "BB",
  BDT: "BD",
  BGN: "BG",
  BHD: "BH",
  BIF: "BI",
  BMD: "BM",
  BND: "BN",
  BOB: "BO",
  BRL: "BR",
  BSD: "BS",
  BWP: "BW",
  BYN: "BY",
  BZD: "BZ",
  CAD: "CA",
  CDF: "CD",
  CHF: "CH",
  CLP: "CL",
  CNY: "CN",
  COP: "CO",
  CRC: "CR",
  CUP: "CU",
  CVE: "CV",
  CZK: "CZ",
  DJF: "DJ",
  DKK: "DK",
  DOP: "DO",
  DZD: "DZ",
  EGP: "EG",
  ETB: "ET",
  EUR: "EU",
  FJD: "FJ",
  FKP: "FK",
  GBP: "GB",
  GEL: "GE",
  GHS: "GH",
  GIP: "GI",
  GMD: "GM",
  GNF: "GN",
  GTQ: "GT",
  GYD: "GY",
  HKD: "HK",
  HNL: "HN",
  HRK: "HR",
  HTG: "HT",
  HUF: "HU",
  IDR: "ID",
  ILS: "IL",
  INR: "IN",
  IQD: "IQ",
  IRR: "IR",
  ISK: "IS",
  JMD: "JM",
  JOD: "JO",
  JPY: "JP",
  KES: "KE",
  KGS: "KG",
  KHR: "KH",
  KMF: "KM",
  KRW: "KR",
  KWD: "KW",
  KZT: "KZ",
  LAK: "LA",
  LBP: "LB",
  LKR: "LK",
  LRD: "LR",
  LSL: "LS",
  LYD: "LY",
  MAD: "MA",
  MDL: "MD",
  MGA: "MG",
  MKD: "MK",
  MMK: "MM",
  MNT: "MN",
  MOP: "MO",
  MUR: "MU",
  MVR: "MV",
  MWK: "MW",
  MXN: "MX",
  MYR: "MY",
  MZN: "MZ",
  NAD: "NA",
  NGN: "NG",
  NIO: "NI",
  NPR: "NP",
  NZD: "NZ",
  OMR: "OM",
  PAB: "PA",
  PEN: "PE",
  PGK: "PG",
  PHP: "PH",
  PKR: "PK",
  PLN: "PL",
  PYG: "PY",
  QAR: "QA",
  RON: "RO",
  RSD: "RS",
  RUB: "RU",
  RWF: "RW",
  SAR: "SA",
  SBD: "SB",
  SCR: "SC",
  SDG: "SD",
  SEK: "SE",
  SGD: "SG",
  SLE: "SL",
  SOS: "SO",
  SRD: "SR",
  STN: "ST",
  SYP: "SY",
  SZL: "SZ",
  THB: "TH",
  TJS: "TJ",
  TMT: "TM",
  TND: "TN",
  TOP: "TO",
  TRY: "TR",
  TTD: "TT",
  TWD: "TW",
  TZS: "TZ",
  UAH: "UA",
  UGX: "UG",
  USD: "US",
  UYU: "UY",
  UZS: "UZ",
  VND: "VN",
  VUV: "VU",
  WST: "WS",
  XAF: "CM",
  XCD: "AG",
  XOF: "SN",
  XPF: "PF",
  YER: "YE",
  ZAR: "ZA",
  ZMW: "ZM"
};


// Elements
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");

const amountInput = document.querySelector("#amount");

const form = document.querySelector("#currency-form");

const swapButton = document.querySelector("#swap");

const convertButton =
  document.querySelector("#convert-btn");

const message =
  document.querySelector("#message");

const fromFlag =
  document.querySelector("#from-flag");

const toFlag =
  document.querySelector("#to-flag");


// Populate currency dropdowns
function populateCurrencies() {

  Object.keys(currencies).forEach((currency) => {

    // FROM
    const fromOption =
      document.createElement("option");

    fromOption.value = currency;
    fromOption.textContent = currency;

    if (currency === "USD") {
      fromOption.selected = true;
    }

    fromSelect.appendChild(fromOption);


    // TO
    const toOption =
      document.createElement("option");

    toOption.value = currency;
    toOption.textContent = currency;

    if (currency === "INR") {
      toOption.selected = true;
    }

    toSelect.appendChild(toOption);

  });
}


// Update flags
function updateFlag(select, image) {

  const currency =
    select.value;

  const countryCode =
    currencies[currency];

  image.src =
    `https://flagsapi.com/${countryCode}/flat/64.png`;

  image.alt =
    `${currency} flag`;
}


// Fetch exchange data
async function fetchExchangeRate(baseCurrency) {

  const currency =
    baseCurrency.toLowerCase();


  // First API
  const url =
    `${API_URL}/${currency}.json`;


  try {

    const response =
      await fetch(url);

    if (!response.ok) {
      throw new Error("Primary API failed");
    }

    return await response.json();

  } catch (error) {

    console.log(
      "Primary API failed. Trying fallback..."
    );


    // Fallback API
    const fallbackUrl =
      `${FALLBACK_API_URL}/${currency}.json`;


    const response =
      await fetch(fallbackUrl);

    if (!response.ok) {
      throw new Error(
        "Both currency APIs failed"
      );
    }

    return await response.json();
  }
}


// Update exchange rate
async function updateExchangeRate() {

  const amount =
    Number(amountInput.value);


  // Validate amount
  if (!Number.isFinite(amount) || amount <= 0) {

    message.textContent =
      "Please enter a valid amount.";

    message.classList.add("error");

    return;
  }


  const fromCurrency =
    fromSelect.value;

  const toCurrency =
    toSelect.value;


  message.classList.remove("error");

  convertButton.disabled = true;

  convertButton.textContent =
    "Loading...";

  message.textContent =
    "Fetching exchange rate...";


  try {

    // Same currency
    if (fromCurrency === toCurrency) {

      message.textContent =
        `${formatNumber(amount)} ${fromCurrency} = ${formatNumber(amount)} ${toCurrency}`;

      return;
    }


    // Get all rates for FROM currency
    const data =
      await fetchExchangeRate(fromCurrency);


    /*
      New API structure:

      {
        "date": "...",
        "usd": {
          "inr": 95.2309,
          "eur": 0.85,
          ...
        }
      }
    */

    const rates =
      data[fromCurrency.toLowerCase()];


    if (!rates) {
      throw new Error(
        "Currency rates not found."
      );
    }


    const rate =
      rates[toCurrency.toLowerCase()];


    if (
      typeof rate !== "number" ||
      !Number.isFinite(rate)
    ) {
      throw new Error(
        "Exchange rate not available."
      );
    }


    const convertedAmount =
      amount * rate;


    message.textContent =
      `${formatNumber(amount)} ${fromCurrency} = ${formatNumber(convertedAmount)} ${toCurrency}`;


  } catch (error) {

    console.error(
      "Currency conversion error:",
      error
    );


    message.textContent =
      "Unable to get exchange rate. Please try again.";

    message.classList.add("error");


  } finally {

    convertButton.disabled = false;

    convertButton.textContent =
      "Get Exchange Rate";
  }
}


// Format number
function formatNumber(number) {

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 4
  }).format(number);
}


// Swap currencies
function swapCurrencies() {

  const oldFrom =
    fromSelect.value;

  const oldTo =
    toSelect.value;


  fromSelect.value =
    oldTo;

  toSelect.value =
    oldFrom;


  updateFlag(
    fromSelect,
    fromFlag
  );

  updateFlag(
    toSelect,
    toFlag
  );


  updateExchangeRate();
}


// Events

fromSelect.addEventListener(
  "change",
  () => {

    updateFlag(
      fromSelect,
      fromFlag
    );

    updateExchangeRate();
  }
);


toSelect.addEventListener(
  "change",
  () => {

    updateFlag(
      toSelect,
      toFlag
    );

    updateExchangeRate();
  }
);


swapButton.addEventListener(
  "click",
  swapCurrencies
);


form.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();

    updateExchangeRate();
  }
);


// Start application

populateCurrencies();

updateFlag(
  fromSelect,
  fromFlag
);

updateFlag(
  toSelect,
  toFlag
);

updateExchangeRate();