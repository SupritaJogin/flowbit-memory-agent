import { db } from "./memoryStore";

export interface ResolutionMemory {
  id?: number;
  invoiceNumber: string;
  vendor: string;
  actionTaken: string; // e.g., "HUMAN_APPROVED" | "HUMAN_REJECTED"
  timestamp: string;
}

export function saveResolution(
  invoiceNumber: string,
  vendor: string,
  actionTaken: string
) {
  db.run(
    `INSERT INTO memory (type, key, value, confidence, lastUpdated)
     VALUES ('resolution', ?, ?, ?, ?)`,
    [invoiceNumber + "_" + vendor, actionTaken, 1, new Date().toISOString()]
  );
}

export function recallResolution(
  invoiceNumber: string,
  vendor: string,
  callback: (rows: any[]) => void
) {
  db.all(
    `SELECT * FROM memory
     WHERE type = 'resolution' AND key = ?`,
    [invoiceNumber + "_" + vendor],
    (err, rows) => {
      if (err) throw err;
      callback(rows);
    }
  );
}
