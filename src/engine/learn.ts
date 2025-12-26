import { saveCorrectionMemory } from "../memory/correctionMemory";
import { db } from "../memory/memoryStore";

export function learnFromHuman(
  vendor: string,
  key: string,
  approved: boolean
) {
  db.get(
    `SELECT * FROM memory WHERE vendor=? AND key=? AND type='vendor'`,
    [vendor, key],
    (_, row: any) => {
      if (!row) return;

      let newConfidence = row.confidence;

      if (approved) {
        newConfidence = Math.min(1, row.confidence + 0.1);
      } else {
        newConfidence = Math.max(0, row.confidence - 0.2);
      }

      db.run(
        `UPDATE memory SET confidence=?, lastUpdated=? WHERE id=?`,
        [newConfidence, new Date().toISOString(), row.id]
      );

      console.log(
        `Memory updated for ${vendor} (${key}) → confidence: ${newConfidence}`
      );
    }
  );
}// ---- HUMAN APPROVED CORRECTION (VAT INCLUDED) ----
saveCorrectionMemory(
  "VAT_INCLUDED",
  "RECOMPUTE_GROSS_NET",
  0.7
);

