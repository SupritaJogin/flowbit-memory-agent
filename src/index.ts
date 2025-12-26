import { applyMemory } from "./engine/apply";
import { Invoice } from "./types/invoice";

// Sample invoices
const invoices: Invoice[] = [
  {
    invoiceNumber: "INV-A-001",
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum: 12-12-2025",
    extractedFields: { Leistungsdatum: "12-12-2025", amount: 1000 },
  },
  {
    invoiceNumber: "INV-A-002",
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum: 15-12-2025",
    extractedFields: { Leistungsdatum: "15-12-2025", amount: 1200 },
  },
  {
    invoiceNumber: "INV-A-001", // Duplicate
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum: 12-12-2025",
    extractedFields: { Leistungsdatum: "12-12-2025", amount: 1000 },
  },
];

console.log("=== Running Memory Agent Demo ===");

invoices.forEach((invoice) => {
  applyMemory(invoice, (result) => {
    console.log(`\nInvoice Result for ${invoice.invoiceNumber}`);
    console.log(JSON.stringify(result, null, 2));
  });
});
