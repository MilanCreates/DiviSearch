import { tickerMap } from "./tickerMap.js";
import { fetchDividendData } from "./fetchDividends.js";
import { analyzeDividends, saveToCSV } from "./filterUnregularDividends.js";

import {
  analyzeAllDividends,
  saveToOwnCSV,
  addIrregularStock,
} from "./analizeDividends.js";

async function runAnalysis() {
  for (const [name, ticker] of Object.entries(tickerMap)) {
    const dividends = await fetchDividendData(ticker);
    if (dividends) {
      analyzeDividends(ticker, dividends);
    }
  }
  saveToCSV(); // <- Wichtig: CSV schreiben, wenn alle fertig sind
}

async function run() {
  for (const [name, ticker] of Object.entries(tickerMap)) {
    const dividends = await fetchDividendData(ticker);
    if (dividends) {
      analyzeAllDividends(ticker, dividends);
    }
  }
  saveToOwnCSV(); // <- Wichtig: CSV schreiben, wenn alle fertig sind
}

run();

runAnalysis();
