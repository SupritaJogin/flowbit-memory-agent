import { recallResolution } from "../memory/resolutionMemory";
import { recallCorrectionMemory } from "../memory/correctionMemory";
import { decideAction } from "./decide";
import { recallVendorMemory } from "../memory/vendorMemory";
import { Invoice } from "../types/invoice";

// Keep track of processed invoices globally for duplicate detection
const processedInvoices: { vendor: string; invoiceNumber: string }[] = [];

export function applyMemory(
  invoice: Invoice,
  callback: (result: any) => void
) {
  // ---- DUPLICATE CHECK ----
  const isDuplicate = processedInvoices.some(
    (inv) =>
      inv.vendor === invoice.vendor &&
      inv.invoiceNumber === invoice.invoiceNumber
  );

  if (isDuplicate) {
    callback({
      normalizedInvoice: invoice.extractedFields,
      proposedCorrections: ["Duplicate invoice detected"],
      requiresHumanReview: true,
      decision: "ESCALATE",
      reasoning: "Duplicate invoice – memory not updated",
      confidenceScore: 0,
      memoryUpdates: [],
      auditTrail: [
        {
          step: "apply",
          timestamp: new Date().toISOString(),
          details: "Duplicate invoice detected – no memory update",
        },
      ],
    });
    return;
  }

  // ---- MAIN MEMORY LOGIC ----
  recallVendorMemory(invoice.vendor, (vendorMemories: any[]) => {
    const normalizedInvoice = { ...invoice.extractedFields };
    const proposedCorrections: string[] = [];
    const reasoning: string[] = [];
    let maxConfidence = 0;

    // ---- Apply Vendor Memory ----
    vendorMemories.forEach((mem) => {
      if (mem.key in normalizedInvoice) {
        normalizedInvoice[mem.value] = normalizedInvoice[mem.key];
        proposedCorrections.push(`${mem.key} → ${mem.value}`);
        reasoning.push(`Applied vendor memory for ${mem.key}`);
        maxConfidence = Math.max(maxConfidence, mem.confidence);
      }
    });

    let confidenceScore = maxConfidence;

    // ---- Apply Correction Memory (e.g., VAT_INCLUDED) ----
    const applyCorrections = () => {
      if (invoice.rawText && invoice.rawText.includes("MwSt. inkl")) {
        recallCorrectionMemory("VAT_INCLUDED", (rows) => {
          if (rows.length > 0) {
            proposedCorrections.push(
              "Prices include VAT → recompute gross/net"
            );
            reasoning.push("Applied correction memory for VAT_INCLUDED");
            confidenceScore = Math.min(confidenceScore + 0.1, 1);
          } else {
            proposedCorrections.push(
              "Possible VAT included – needs human confirmation"
            );
            reasoning.push(
              "Detected VAT_INCLUDED pattern (not learned yet)"
            );
          }

          applyResolution();
        });
      } else {
        applyResolution();
      }
    };

    // ---- Apply Resolution Memory ----
    const applyResolution = () => {
      recallResolution(invoice.invoiceNumber, invoice.vendor, (resRows) => {
        if (resRows.length > 0) {
          confidenceScore = Math.min(confidenceScore + 0.1, 1);
          reasoning.push("Boosted confidence from previous human approval");
        }

        // ---- Make final decision ----
        const decision = decideAction(confidenceScore);
        const requiresHumanReview = decision !== "AUTO_ACCEPT";

        // ---- Return final result ----
        callback({
          normalizedInvoice,
          proposedCorrections,
          requiresHumanReview,
          decision,
          reasoning: reasoning.join("; "),
          confidenceScore,
          memoryUpdates: [],
          auditTrail: [
            {
              step: "apply",
              timestamp: new Date().toISOString(),
              details:
                "Applied vendor memory, correction memory, resolution memory",
            },
          ],
        });

        // ---- Mark invoice as processed ----
        processedInvoices.push({
          vendor: invoice.vendor,
          invoiceNumber: invoice.invoiceNumber,
        });
      });
    };

    // Start correction memory logic
    applyCorrections();
  });
}
