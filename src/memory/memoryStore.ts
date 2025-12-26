import sqlite3 from "sqlite3";

// Open (or create) database file
export const db = new sqlite3.Database("memory.db", (err) => {
  if (err) console.error("DB Connection Error:", err);
  else console.log("Memory DB connected successfully");
});

// Create memory table if not exists
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      vendor TEXT,
      key TEXT,
      value TEXT,
      confidence REAL,
      lastUpdated TEXT
    )
  `);
});
