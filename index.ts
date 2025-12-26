import { sampleInvoices } from "./data/sampleInvoices";
import { applyMemory } from "./engine/apply";

console.log("=== Running Memory Agent Demo ===");

// Create a test array: include a duplicate invoice deliberately
const invoicesToTest = [...sampleInvoices, sampleInvoices[0]];

invoicesToTest.forEach((invoice) => {
  applyMemory(invoice, (result) => {
    console.log(`\nInvoice Result for ${invoice.invoiceNumber}`);
    console.log(JSON.stringify(result, null, 2));
  });
});
