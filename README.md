\# Flowbit AI Memory Agent



\## Overview

This project implements a memory-driven AI agent for invoice processing.

The system learns from past human corrections and vendor-specific patterns

to improve automation decisions over time.



\## Tech Stack

\- TypeScript (strict mode)

\- Node.js

\- File-based / SQLite memory storage



\## Memory Types Implemented

1\. Vendor Memory – Learns vendor-specific field mappings (e.g., Leistungsdatum → serviceDate)

2\. Correction Memory – Learns repeated correction patterns (VAT included, etc.)

3\. Resolution Memory – Tracks whether humans approved or rejected past decisions



\## Decision Logic

\- Uses learned memory before final decision

\- AUTO\_ACCEPT for high confidence

\- AUTO\_CORRECT for medium confidence

\- ESCALATE for low confidence or duplicates



\## Learning Demonstration

1\. Invoice #1 is flagged and requires human review

2\. Human correction is applied and stored in memory

3\. Invoice #2 from same vendor is processed automatically

4\. Confidence score increases over time



\## Auditability

Each invoice includes an audit trail showing:

\- recall

\- apply

\- decide

\- learn steps



\## How to Run

```bash

npm install

npx ts-node src/index.ts



