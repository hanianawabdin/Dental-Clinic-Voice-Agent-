# 📋 Meeting Minutes — AI Voice Agent for Dental Clinic

This directory contains the documented minutes and requirements/design validation records from meetings held with the client (**Mr. Muhammad Huzaifa**, CEO, Cortex Digital Systems Pvt Ltd) for the **AI Voice Agent for Dental Clinic** project.

---

## 💡 Project Core Idea
The goal of this project is to build a bilingual (**English & Urdu**, including code-switching) browser-based AI Voice Agent for a dental clinic. Acting as a virtual receptionist, the agent allows patients to book, reschedule, cancel, and check appointments, inquire about clinic services/timings, and escalate medical emergencies to human staff. The system also includes a role-based web dashboard for clinic staff (Admin, Receptionist, Doctor) to manage schedules, reminders, and callback alerts without storing sensitive medical history.

---

## 📂 Summary of Meeting Documents

### 1. [`Meeting 1.docx`](./Meeting%201.docx) — Initial Client Requirements
- **Focus:** Baseline Functional & Non-Functional Requirements (Demo-focused).
- **Key Highlights:**
  - **Voice & Intents:** Browser voice call support in English and Urdu; handles booking, rescheduling, cancellation, appointment lookup, FAQs, and human handoff.
  - **Scheduling & Status:** Slot availability checks, double-booking prevention, and appointment lifecycle tracking (`Booked`, `Arrived`, `Completed`, `Cancelled`, `No-show`).
  - **Reminders & Alerts:** 24-hour pre-appointment reminders, 6-month checkup recalls, and callback alerts for emergencies or repeated misunderstandings.
  - **Tech & Security Constraints:** HTTPS deployment (Render/Railway), `.env` secret management, `bcrypt` password hashing, and strict privacy (no medical history stored).

---

### 2. [`Meeting 2.docx`](./Meeting%202.docx) — Business Rules & Workflow Elicitation
- **Meeting Date:** 29 October 2026
- **Focus:** Detailed Business Logic, Staff Roles, and Bilingual Speech Handling.
- **Key Highlights:**
  - **Booking & Cancellation Rules:** Default 30-minute slots (adjustable per treatment); bookings allowed up to 30 days in advance; cancellations/reschedules permitted up to 2 hours prior; max 2 active future appointments per patient.
  - **Automation & Policies:** Auto-marking `No-show` 30 minutes past appointment time; automatic blocking of doctor leaves and clinic holidays.
  - **Emergency & Escalation:** Immediate escalation for critical symptoms (chest pain, breathing difficulty, severe bleeding, stroke signs) with a 10-minute target callback window.
  - **Roles & Language:** Defined workflows for **Admin**, **Receptionist**, and **Doctor**. Added support for Urdu-English **code-switching** and mandatory verbal recording consent at call start (saving text transcripts only).

---

### 3. [`Meeting 3.docx`](./Meeting%203.docx) — SRS Validation & Prototype Scope Sign-Off
- **Meeting Date:** 13 November 2026
- **Focus:** Actor Validation, MoSCoW Prioritization, Performance Targets, and Prototype Boundaries.
- **Key Highlights:**
  - **Validated Actors:** Patient, AI Voice Agent, Receptionist, Admin, and Doctor.
  - **MoSCoW Prioritization:**
    - *MUST (Prototype Core):* Booking (zero double-booking), patient registration, doctor availability, emergency escalation, staff login dashboard, and bilingual voice support.
    - *SHOULD (Enhancements):* Automated reminders/recalls, full callback workflow, doctor schedule view, and call analytics.
  - **Performance & Accuracy SLAs:** Voice response latency under **2s (English)** and **3s (Urdu via Uplift AI bridge)**; API responses under **500ms**; handling **3+ concurrent calls**; ≥ 80% test call accuracy for the prototype.
  - **Signed-Off Scope:** In-browser WebRTC calls (via Vapi Web SDK) are **In Scope**. PSTN/SIP phone trunks, outbound SMS/WhatsApp, and legacy third-party integrations are **Out of Scope** for Milestone 2, Stage 1.

---

### 4. [`Meeting 4.docx`](./Meeting%204.docx) — Paper-Based Prototype Review
- **Meeting Date:** 15 December 2026
- **Focus:** First Milestone 3 design validation session reviewing paper-based prototypes derived from SRS Version 1.0.
- **Key Highlights:**
  - **Patient-Facing Interfaces:** Voice Call Page (EN/UR selection, text-only recording consent, live status indicators) and Self-Service Booking & Callback (dentist/First Available picker, service/duration selector, phone lookup, red-flag emergency guidance, callback form).
  - **Staff & Role-Based Interfaces:** Unified Staff Login, prioritized Receptionist Dashboard (today's appointments, 10-min SLA callback alerts, due reminders), Admin Configuration Panel, and Read-Only Doctor Schedule View.
  - **Key Decisions:** Remove the `"Preferred lang"` dropdown from the `"Book your appointment"` form on Screen 3; remaining screens approved; recording consent remains mandatory pre-call; Stage 1 reminders remain manual in-system follow-up (`BR-10`, `FR-30`).

---

### 5. [`Meeting 5.docx`](./Meeting%205.docx) — Updated Prototype Approval
- **Meeting Date:** 16 December 2026
- **Focus:** Follow-up Milestone 3 design validation verifying Meeting 4 revisions and clarifying automatic EN/UR detection.
- **Key Highlights:**
  - **AI Voice Panel (Screen 3):** Replaced separate `"Call in English"` and `"Urdu Call"` buttons with a unified **`"Start Call (Auto EN/UR)"`** button featuring explicit auto-detection and code-switching labels.
  - **Booking Form (Screen 3):** `"Preferred lang"` dropdown removed; clean `3×2` layout retained without Email (`BR-16`).
  - **Staff Portal (Sheet 2):** Approved unchanged (`10/6/2` tab split for Admin, Receptionist, and Read-Only Doctor).
  - **Interactive Prototype Scope Note (Hatchable):** Demonstrates clickable patient portal, simulated voice receptionist (browser speech APIs), and role-based staff portal with sample data. Live Vapi/Deepgram/ElevenLabs/Uplift/GPT-4o-mini integrations, PostgreSQL persistence, full security hardening, automated background jobs, and formal NFR verification remain reserved for full implementation.

---

### 6. [`Meeting 6.docx`](./Meeting%206.docx) — Final Design & Interactive Prototype Review (Milestone 3 Sign-Off)
- **Meeting Date:** 25 December 2026
- **Focus:** Final Milestone 3 validation and sign-off prior to the 28 December 2026 submission deadline.
- **Key Highlights:**
  - **Interactive Prototype (Hatchable):** Approved live clickable prototype covering patient and staff flows ([smile-dental-clinic.hatchable.site](https://smile-dental-clinic.hatchable.site/#top)).
  - **Behavioral Diagrams:** Use Case Diagram, DFDs (Levels 0–2), Sequence Diagrams, and Activity Diagrams reviewed and approved.
  - **Structural Diagrams:** OOP Class Diagram (distinct from ERD) and Component Diagram reviewed and approved.
  - **Outcome:** Formal Milestone 3 approval granted by **Mr. Muhammad Huzaifa** (CEO, Cortex Digital Systems Pvt Ltd), clearing the team to finalize the Design Report and submit Milestone 3.

---

## 🛠️ Quick Reference: System Boundaries
- **Languages:** English, Urdu, and Mixed (Code-Switched)
- **Privacy Standard:** Stores only Name, Phone Number, Preferred Language, and Appointment Metadata (Zero EHR/Medical History).
- **Architecture:** WebRTC Browser Client → Vapi SDK / Uplift AI Bridge → FastAPI Backend & RBAC Dashboard.
- **Live Interactive Prototype (Milestone 3):** [https://smile-dental-clinic.hatchable.site/#top](https://smile-dental-clinic.hatchable.site/#top)
