import { db } from "./memoryStore";

export interface CorrectionMemory {
  id?: number;
  problemType: string;
  strategy: string;
  confidence: number;
  lastUpdated: string;
}

export function saveCorrectionMemory(
  problemType: string,
  strategy: string,
  confidence: number
) {
  db.run(
    `INSERT INTO memory (type, key, value, confidence, lastUpdated)
     VALUES ('correction', ?, ?, ?, ?)`,
    [problemType, strategy, confidence, new Date().toISOString()]
  );
}

export function recallCorrectionMemory(
  problemType: string,
  callback: (rows: any[]) => void
) {
  db.all(
    `SELECT * FROM memory
     WHERE type = 'correction' AND key = ?`,
    [problemType],
    (err, rows) => {
      if (err) throw err;
      callback(rows);
    }
  );
}
