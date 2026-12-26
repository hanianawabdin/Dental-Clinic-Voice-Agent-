<div align="center">

<h1>Smile Dental Clinic — AI Voice Agent</h1>

<p><strong>Bilingual (English &amp; Urdu) Web-Based Dental Clinic Voice Receptionist &amp; Staff Portal</strong></p>

<p><code>CSC-331: Software Engineering</code> &nbsp;|&nbsp; <code>Namal University, Mianwali</code> &nbsp;|&nbsp; <code>Milestone 3 Complete</code> &nbsp;|&nbsp; <a href="https://smile-dental-clinic.hatchable.site/">Live Prototype</a></p>

</div>

---

Many small dental clinics still manage appointments manually over the phone, so receptionists can only handle one caller at a time and patients frequently miss bookings. **Smile Dental Clinic — AI Voice Agent** is a browser-based bilingual voice assistant that lets patients speak in **English, Urdu, or mixed Urdu–English** directly from a web page (no phone dialing required) to book, reschedule, cancel, or check appointments and raise urgent callback alerts.

Developed for **CSC-331: Software Engineering** at **Namal University, Mianwali**, in collaboration with **Mr. Muhammad Huzaifa** (CEO, **Cortex Digital Systems Pvt Ltd**).

---

## Key Features

- **Bilingual Voice Interaction (EN / UR / Mixed):** Automatically detects English or Urdu speech, supports mixed Urdu–English queries, and includes a manual language switch button.
- **Consent-First Logging:** Asks for patient permission before saving call text transcripts; call metadata is logged safely without storing audio files.
- **Smart Appointment Scheduling:** Service-based durations (default 30 min), automatic blocking of doctor leaves and clinic holidays, maximum 2 active future bookings (`BR-03`), atomic double-booking prevention (`BR-04`), and automatic suggestions for the next available doctor.
- **2-Hour Change Cutoff (`BR-05`):** Self-service rescheduling and cancellation are permitted up to 2 hours before the appointment; later requests offer a receptionist callback.
- **Emergency Red-Flag Triage (`BR-11`, `BR-12`):** Detects **chest pain, difficulty breathing, severe bleeding, unconsciousness, or stroke symptoms**, immediately advises emergency medical care, and creates a high-priority callback alert with a **10-minute clinic-hours SLA**.
- **Role-Based Staff Portal:** Separate views for **Admin** (full configuration, schedules, leaves, services, call history & stats), **Receptionist** (bookings, reminders queue, emergency callback alerts), and **Doctor** (read-only assigned schedule).

---

## Target System Architecture (SRS V1.0)

```mermaid
flowchart TD
    UI["Layer 1: Presentation\nReact + Vite (Patient Call Page & Staff Dashboards)"] --> API["Layer 2: API & Scheduler\nFastAPI | Vapi Webhooks | Uplift Bridge | APScheduler (5 min)"]
    API --> SVC["Layer 4: Business Logic\nPatient, Booking, Availability, Callback, Reminder & Auth Services"]
    SVC --> DB["Layer 3: Data Persistence\nSQLAlchemy ORM + PostgreSQL (11 Normalized Tables)"]
    API --> ADP["Layer 5: Integration Adapters\nVapi | Deepgram | ElevenLabs | Uplift AI | OpenAI"]
```

---

## Repository Structure

```text
Dental-Clinic-Voice-Agent-/
├── README.md                            # Project overview & documentation index
├── Dental_Voice_Agent_Requirements.pdf  # Initial requirements, architecture & plan from RP
├── Meeting Minutes/                     # Client requirement discussions & Milestone 3 approval notes
├── Milestone 1/                         # Project proposal
├── Milestone 2/                         # Software Requirements Specification (SRS V1.0) & Use Case diagram
├── Milestone 3/                         # Design Report PDF, 12 UML/DFD PDFs, Paper Prototypes & index.html
└── source/                              # Live Hatchable prototype source code & setup guide
    ├── api/
    │   ├── rpc.js                       # Booking, staff & alert logic
    │   ├── stt.js                       # Speech-to-text endpoint (Google Gemini)
    │   └── tts.js                       # Text-to-speech endpoint (Google Gemini)
    ├── lib/
    │   └── core.js                      # Database setup, time slots & password hashing
    ├── public/
    │   └── index.html                   # Website, voice agent & staff portal UI
    ├── scripts/
    │   └── make-admin.mjs               # Script to generate first admin login SQL
    ├── hatchable.toml                   # Hatchable hosting configuration
    └── README.md                        # Prototype-specific deployment instructions
```

---

## Technology Stack

| Layer | Planned Target Stack (SRS V1.0) | Live Prototype Stack (`source/`) |
| --- | --- | --- |
| **Frontend** | React, Vite, Tailwind CSS | Single-page HTML/CSS/JS (`public/index.html`) |
| **Voice & AI** | Vapi, Deepgram Nova-2, ElevenLabs, Uplift AI, GPT-4o-mini | Google Gemini (`api/stt.js`, `api/tts.js`) |
| **Backend & Jobs** | Python, FastAPI, SQLAlchemy, APScheduler | Hatchable serverless endpoints (`api/rpc.js`, `lib/core.js`) |
| **Database** | PostgreSQL (11 normalized tables) | Hatchable managed database |
| **Testing** | pytest, Postman | Manual end-to-end prototype walkthrough |
| **Hosting** | Render / Railway (backend), Vercel (frontend) | Hatchable ([Live Demo](https://smile-dental-clinic.hatchable.site/)) |

> **Note:** The live prototype in `source/` uses a lightweight Hatchable stack so patient and staff workflows can be demonstrated online immediately. To look up an appointment in the live prototype, it also asks for the appointment number alongside the phone number.

---

## Deploying the Prototype (`source/`)

> This code runs on the **Hatchable** platform and will not run as a plain Node.js server.

1. Create a new **Hatchable** project and upload the files from `source/` preserving the same folder paths.
2. Add `GEMINI_API_KEY` in the project environment settings (never commit API keys to GitHub).
3. Deploy the project, then open the live site once so the database tables are initialized automatically.
4. Run the following locally to generate the SQL for the first administrator account, then execute the printed SQL in your Hatchable database:
   ```bash
   node scripts/make-admin.mjs "your-password"
   ```
5. Sign in as `admin` on the Staff Portal and create any additional receptionist or doctor accounts.

---

## Team Members

**Department of Computer Science — Namal University, Mianwali (BSCS 3rd Semester)**

| S. No. | Name | Roll Number | Email |
| :---: | --- | :---: | --- |
| 1 | Adeel Ahmad Subhani | NUM-BSCS-2025-02 | bscs25f02@namal.edu.pk |
| 2 | Hania Nawab | NUM-BSCS-2025-17 | bscs25f17@namal.edu.pk |
| 3 | Muhammad Rehan | NUM-BSCS-2025-39 | bscs25f39@namal.edu.pk |
| 4 | Raheela Aziz | NUM-BSCS-2025-47 | bscs25f47@namal.edu.pk |

**Requirement Provider:** Mr. Muhammad Huzaifa, CEO, Cortex Digital Systems Pvt Ltd  
**Live Interactive Prototype:** https://smile-dental-clinic.hatchable.site/
