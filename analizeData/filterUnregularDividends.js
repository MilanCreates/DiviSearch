import fs from 'fs';

const regularStocks = [];

export function addRegularStock(ticker, months) {
  regularStocks.push({ ticker, months });
}

export function saveToCSV(filename = 'data.csv') {
  const header = 'Ticker,Regelmäßige Dividendenmonate\n';
  const rows = regularStocks.map(({ ticker, months }) => {
    return `${ticker},"${months.join(';')}"`;
  });
  const csvContent = header + rows.join('\n');
  fs.writeFileSync(filename, csvContent, 'utf-8');
  console.log(`CSV-Datei ${filename} wurde gespeichert.`);
}

export function analyzeDividends(ticker, dividends) {
  const monthCounts = new Map();

  dividends.forEach((el) => {
    const date = new Date(el.date * 1000);
    const month = date.getMonth() + 1;
    monthCounts.set(month, (monthCounts.get(month) || 0) + 1);
  });

  const minOccurrences = 4;
  const regularMonths = [...monthCounts.entries()]
    .filter(([_, count]) => count >= minOccurrences)
    .map(([month]) => month);

  if (regularMonths.length > 0) {
    console.log(`${ticker} Regelmäßige Dividendenmonate:`);
    regularMonths.forEach((m) => console.log(`Monat: ${m}`));

    addRegularStock(ticker, regularMonths);
  } else if (dividends.length > 0) {
    console.log(`${ticker} Dividendenauszahlungen:`);
    dividends.forEach((div) => {
      const datum = new Date(div.date * 1000).toLocaleDateString("de-DE");
      console.log(`Datum: ${datum} Wert: ${div.amount}`);
    });
  } else {
    console.log(`${ticker}: Keine Dividenden gefunden.`);
  }
}
