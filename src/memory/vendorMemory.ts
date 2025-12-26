import { db } from "./memoryStore";

export interface VendorMemory {
  vendor: string;
  key: string;
  value: string;
  confidence: number;
}

// Save a vendor memory
export function saveVendorMemory(memory: VendorMemory) {
  const now = new Date().toISOString();
  db.run(
    `INSERT INTO memory (type, vendor, key, value, confidence, lastUpdated)
     VALUES (?, ?, ?, ?, ?, ?)`,
    ["vendor", memory.vendor, memory.key, memory.value, memory.confidence, now]
  );
}

// Recall vendor memory for a given vendor
export function recallVendorMemory(vendor: string, callback: (rows: any[]) => void) {
  db.all(`SELECT * FROM memory WHERE type='vendor' AND vendor=?`, [vendor], (_, rows) => {
    callback(rows);
  });
}
