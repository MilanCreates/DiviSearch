import yahooFinance from "yahoo-finance2";
import { tickerMap } from "../analizeData/tickerMap.js"; // Enthält die Ticker-ISIN-Zuordnung

async function fetchStockInfo() {
  const stockData = [];

  for (const [companyName, ticker] of Object.entries(tickerMap)) {
    try {
      // Abruf von Firmendetails
      const result = await yahooFinance.quoteSummary(ticker, {
        modules: ["assetProfile"],
      });
      //console.log(JSON.stringify(result, null, 2));

      // ISIN oder Symbol extrahieren
      const isin = result?.assetProfile?.isin || "ISIN nicht verfügbar";
      const exchange = result?.price?.exchangeName || "Börse nicht gefunden";

      stockData.push({ companyName, ticker, isin, exchange });
      console.log(
        `✔️ ${companyName} (${ticker}) - ISIN: ${isin}, Börse: ${exchange}`
      );
    } catch (error) {
      console.error(
        `❌ Fehler beim Abrufen für ${companyName} (${ticker}):`,
        error
      );
    }
  }

  return stockData;
}

// Beispielaufruf
fetchStockInfo().then((data) => console.log("🔹 Abfrage abgeschlossen:", data));
