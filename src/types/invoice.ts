export interface Invoice {
  invoiceNumber: string;
  vendor: string;
  rawText: string;
  extractedFields: {
    [key: string]: any;
  };
}
