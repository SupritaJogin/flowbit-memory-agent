\# Flowbit AI Memory Agent – Invoice Processing



\## Overview

This project implements a memory-driven AI agent that learns from past human corrections and vendor-specific patterns to improve invoice automation over time.



The system does NOT perform OCR. It assumes invoice fields are already extracted.



\## Tech Stack

\- TypeScript (strict mode)

\- Node.js

\- SQLite (persistent memory)



\## Memory Types Implemented

1\. Vendor Memory  

&nbsp;  Learns vendor-specific field mappings (e.g., "Leistungsdatum" → serviceDate).



2\. Correction Memory  

&nbsp;  Learns repeated correction patterns (e.g., VAT included handling).



3\. Resolution Memory  

&nbsp;  Tracks past human approvals/rejections to boost or reduce confidence.



\## Decision Logic

Based on confidence score:

\- AUTO\_ACCEPT

\- AUTO\_CORRECT

\- ESCALATE (human review)



Low-confidence memory is never auto-applied.



\## Output Structure

Each invoice produces:

\- Normalized invoice

\- Proposed corrections

\- Confidence score

\- Reasoning

\- Audit trail



\## Demo



\### ▶ Demo Video

📹 \*\*Google Drive Link:\*\*  

https://drive.google.com/file/d/1FPWbSO1C6xgdAOkdyAkF2B63fDDlTDg6/view?usp=sharing



\### ▶ Run the Demo

```bash

npx ts-node src/index.ts



