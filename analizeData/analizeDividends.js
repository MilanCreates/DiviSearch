import fs from "fs";

const regularStocks = [];
const irregularStocks = [];

export function AddRegularStock(ticker, months) {
  regularStocks.push({ ticker, months });
}
export function saveToOwnCSV(filename = "data2.0.csv") {
  const header = "Ticker,Typ,Monate\n";

  const regularRows = regularStocks.map(({ ticker, months }) => {
    return `${ticker},Regelmäßig,"${months.join(",")}"`;
  });

  const irregularRows = irregularStocks.map(({ ticker, months }) => {
    return `${ticker},Unregelmäßig,"${months.join(",")}"`;
  });

  const csvContent =
    "\ufeff" +
    header +
    regularRows.join("\n") +
    "\n" +
    irregularRows.join("\n");
  fs.writeFileSync(filename, csvContent, "utf-8");

  console.log(`CSV-Datei ${filename} wurde erfolgreich gespeichert.`);
}

export function addIrregularStock(ticker, months) {
  irregularStocks.push({ ticker, months });
}

export function analyzeAllDividends(ticker, dividends) {
  const monthCounts = new Map();

  dividends.forEach((el) => {
    const date = new Date(el.date * 1000);
    const month = date.getMonth() + 1;
    monthCounts.set(month, (monthCounts.get(month) || 0) + 1);
  });

  const regularMonths = [...monthCounts.keys()].sort((a, b) => a - b);
  const isRegular =
    regularMonths.length === 4 &&
    regularMonths[1] - regularMonths[0] === 3 &&
    regularMonths[2] - regularMonths[1] === 3 &&
    regularMonths[3] - regularMonths[2] === 3;

  if (isRegular) {
    console.log(`${ticker} Regelmäßige Dividendenmonate:`);
    regularMonths.forEach((m) => console.log(`Monat: ${m}`));
    AddRegularStock(ticker, regularMonths);
  } else {
    console.log(`${ticker} Unregelmäßige Dividendenauszahlungen:`);
    regularMonths.forEach((m) => console.log(`Monat: ${m}`));
    addIrregularStock(ticker, regularMonths);
  }
}
