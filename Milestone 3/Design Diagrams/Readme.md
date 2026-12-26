# 📐 Design Diagrams — AI Voice Agent for Dental Clinic

This directory contains the finalized **Milestone 3** behavioral and structural design diagrams for the **Smile Dental Clinic — AI Voice Agent** project, strictly aligned with **SRS Version 1.0** and approved by the client (**Mr. Muhammad Huzaifa**, CEO, Cortex Digital Systems Pvt Ltd) in **Meeting 6**.

---

## 📂 Directory Contents

### 1. [`Use Case Diagram.pdf`](./Use%20Case%20Diagram.pdf) — Behavioral (Actors & Scope)
- **Scope:** Captures **5 actors** (`Patient`, `AI Voice Agent`, `Receptionist`, `Admin`, `Doctor`), **16 use cases** (`UC-01` to `UC-16`), and full traceability across **42 functional requirements** (`FR-01` to `FR-42`).
- **Highlights:** Shows `«include»` relationships across bilingual voice call consent, availability lookup, patient lookup/registration, emergency callback escalation, and RBAC staff authentication.

---

### 2. [`Data Flow Diagram/`](./Data%20Flow%20Diagram) — Behavioral (Levels 0–2)
- **Contents:** Context Diagram (**DFD Level 0**), System Breakdown (**DFD Level 1**), and Detailed Appointment/Booking Flow (**DFD Level 2**).
- **Highlights:** Tracks data movement between patients, clinic staff, external voice services, core processes, and operational data stores without storing sensitive EHR/medical history.

---

### 3. [`Sequence Diagrams/`](./Sequence%20Diagrams) — Behavioral (Interaction Flows)
- **Contents:** Three end-to-end interaction flows covering:
  1. **Appointment Booking** (with consent, availability check, and atomic double-booking prevention)
  2. **Reschedule / Cancel** (with 2-hour cutoff rule enforcement)
  3. **Emergency Escalation** (red-flag symptom triage and 10-minute SLA callback alert)

---

### 4. [`Activity Diagrams/`](./Activity%20Diagrams) — Behavioral (Workflow Logic)
- **Contents:** Three swimlane workflow diagrams covering:
  1. **Appointment Booking Workflow**
  2. **Emergency Triage & Callback Workflow**
  3. **Reschedule / Cancel Workflow**
- **Highlights:** Explicitly models decision points, guard conditions (`BR-01` to `BR-05`, `BR-11`, `BR-12`), and UML merge nodes across patient, AI voice agent, backend, and staff lanes.

---

### 5. [`Class Diagram.pdf`](./Class%20Diagram.pdf) — Structural (OOP Domain Model)
- **Highlights:** Object-oriented class design (distinct from the ERD) aligned with SRS Table 3.5 attributes, operations, and **8 enumerations** (`ApptStatus`, `UrgencyEnum`, `AlertStatus`, `ReminderType`, `ReminderStatus`, `RoleEnum`, `BlockType`, `LangEnum`).

---

### 6. [`UML Component Diagram.pdf`](./UML%20Component%20Diagram.pdf) — Structural (5-Layer Architecture)
- **Highlights:** Maps the **five-layer architecture** from SRS Section 2.1.3 — browser clients & staff dashboards (`~30s polling & manual refresh`), `Uplift Bridge` (`WS /uplift/stt`, `POST /uplift/tts`), FastAPI REST endpoints & `APScheduler`, single-responsibility service layer, and external adapters (`VapiAdapter`, `UpliftAdapter` → Uplift AI Scribe, plus configuration-only adapters for Deepgram, ElevenLabs, and OpenAI).

---

## 🛠️ Design Summary
| Category | Diagrams Included | Primary Reference |
| :--- | :--- | :--- |
| **Behavioral** | Use Case, DFDs (Levels 0–2), Sequence (×3), Activity (×3) | SRS v1.0 (`FR-01`–`FR-42`) |
| **Structural** | OOP Class Diagram, 5-Layer UML Component Diagram | SRS Table 3.5 & Section 2.1.3 |
| **Validation Status** | Approved (Milestone 3 Sign-Off — 25 December 2026) | [`Meeting 6.docx`](../Meeting%20Minutes/Meeting%206.docx) |
