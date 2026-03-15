import fs from "fs";
import csv from "csv-parser";

const previousMonthMap = {
  1: "Dezember",
  2: "Januar",
  3: "Februar",
  4: "März",
  5: "April",
  6: "Mai",
  7: "Juni",
  8: "Juli",
  9: "August",
  10: "September",
  11: "Oktober",
  12: "November",
};

// CSV-Daten einlesen, filtern & speichern
export async function readAndProcessCSV(
  filename = "../analizeData/data.csv", // ← Korrigierter Ordnername
  outputFile = "Order.csv"
) {
  const data = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(filename)
      .pipe(csv({ separator: "," })) // Stellt sicher, dass Kommas als Trenner genutzt werden
      .on("data", (row) => {
        //console.log("Gelesene Zeile:", row); // Debugging: Zeigt die gelesene Zeile

        // Überprüfen, ob die Schlüssel existieren und korrekt benannt sind
        const tickerKey = Object.keys(row).find((key) => key.trim().toLowerCase() === "ticker");
        const typeKey = Object.keys(row).find((key) => key.trim().toLowerCase() === "typ");
        const monthsKey = Object.keys(row).find((key) => key.trim().toLowerCase() === "monate");

        if (tickerKey && typeKey && monthsKey && row[typeKey].trim() === "Regelmäßig") {
          const ticker = row[tickerKey].trim();
          const months = row[monthsKey]
            .split(",")
            .map(Number)
            .map((m) => previousMonthMap[m] || m);

          data.push({ ticker, months });
        }
      })
      .on("end", () => {
        if (data.length === 0) {
          console.error("Keine gültigen Daten gefunden. Überprüfe die CSV-Struktur.");
          reject("CSV-Daten sind leer oder falsch formatiert.");
          return;
        }

        console.log("Gefilterte CSV-Daten erfolgreich geladen.");

        // CSV speichern
        const header = "Ticker,Monate\n";
        const rows = data.map(({ ticker, months }) => `${ticker},"${months.join(",")}"`);
        const csvContent = "\ufeff" + header + rows.join("\n");

        fs.writeFile(outputFile, csvContent, "utf-8", (err) => {
          if (err) {
            console.error("Fehler beim Speichern:", err);
          } else {
            console.log(`CSV-Datei ${outputFile} wurde erfolgreich gespeichert.`);
          }
        });

        resolve(data);
      })
      .on("error", (error) => {
        reject(error);
      });
  });
}

// Skript ausführen
readAndProcessCSV()
  .then(() => console.log("Verarbeitung abgeschlossen."))
  .catch((err) => console.error("Fehler:", err));
