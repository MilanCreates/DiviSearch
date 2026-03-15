import yahooFinance from "yahoo-finance2";

export async function fetchDividendData(ticker) {
  try {
    const result = await yahooFinance.chart(ticker, {
      period1: "2020-01-01",
      events: "dividends",
    });

    return result.events?.dividends || [];
  } catch (error) {
    console.error(`Fehler beim Abrufen für ${ticker}:`, error);
    return null;
  }
}
