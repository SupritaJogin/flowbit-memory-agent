export const sampleInvoices = [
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
  // Add a duplicate for testing
  {
    invoiceNumber: "INV-A-001",
    vendor: "Supplier GmbH",
    rawText: "Leistungsdatum: 12-12-2025",
    extractedFields: { Leistungsdatum: "12-12-2025", amount: 1000 },
  },
];
