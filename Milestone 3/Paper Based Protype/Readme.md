# ✏️ Paper-Based Prototype — AI Voice Agent for Dental Clinic

This directory contains the finalized **SRS-V1 aligned paper-based prototype sheets** for the **Smile Dental Clinic — AI Voice Agent** project (**Milestone 3**). Both sheets were reviewed with **Mr. Muhammad Huzaifa** (CEO, Cortex Digital Systems Pvt Ltd) in **Meeting 4** (15 December 2026) and approved after revisions in **Meeting 5** (16 December 2026).

---

## 📂 Prototype Sheets

### 1. [`Patient Portal.png`](./Patient%20Portal.png) — Sheet 1: Patient Portal (Screens 1–4)
- **Screen 1 — Home & Stats:** Hero overview, clinic stats (`3 Dentists`, `24/7 Booking`, `2 Languages`, `<2 min To book`), and quick CTAs (`Book Your Appointment`, `Explore Our Services`).
- **Screen 2 — Services & How It Works:** Available dental treatments and 3-step booking flow (`Choose dentist` → `Date & time` → `Confirm`).
- **Screen 3 — AI Voice & Booking Form:**
  - Unified **`"Start Call (Auto EN/UR)"`** button with automatic English/Urdu detection and code-switching label.
  - Mandatory pre-call recording consent checkbox (text-only transcription; no audio stored).
  - Simplified **`3×2` booking form** (Full name, Phone number, Treatment, Dentist / First available, Date, Time) — `"Preferred lang"` dropdown and Email field removed (`BR-16`).
  - Displays core booking rules (`0–30 days ahead`, `max 2 active`, `2h cutoff`).
- **Screen 4 — Manage, Emergency & FAQ:** Phone-based appointment lookup (`2h cutoff`, `Auto No-show 30 min`), red-flag emergency callback form (`10-min` clinic-hours SLA), and common FAQs (including Urdu support).

---

### 2. [`Staff Portal.jpeg`](./Staff%20Portal.jpeg) — Sheet 2: Staff Portal (Screens 5–7)
- **Screen 5 — Staff Login:** Unified username/password authentication routing Receptionist, Admin, and Doctor users to their role-specific workspace.
- **Screen 6 — Admin / Receptionist Dashboard:**
  - **Admin:** Full **10-tab** view (`All bookings`, `Day list`, `Reminders due`, `Callback alerts`, `Doctors`, `Leave & holidays`, `Services`, `Stats`, `Call history`, `Clinic & staff`).
  - **Receptionist:** Focused **6-tab** view (excludes Doctors, Leave & holidays, Services, and Clinic & staff).
  - Highlights manual Stage 1 reminders (`24h`, optional `2h`, `6-mo recall` — `BR-10`, `FR-30`) and `10-min SLA` callback alerts.
- **Screen 7 — Doctor Portal (Read-Only):** Dedicated **2-tab** view (`All bookings`, `Day list`) displaying only the logged-in doctor's own assigned appointments.

---

## 🔄 Revision Summary (Meeting 4 → Meeting 5)
| Element | Meeting 4 (Initial) | Meeting 5 (Approved Final) |
| :--- | :--- | :--- |
| **Voice Call Button (Screen 3)** | Two separate buttons (`Call in English`, `Urdu Call`) | Unified **`"Start Call (Auto EN/UR)"`** with auto-detection & code-switching |
| **Booking Form (Screen 3)** | Included `"Preferred lang"` dropdown | Dropdown removed; clean **`3×2` layout** without Email (`BR-16`) |
| **Staff Portal (Sheet 2)** | `10 / 6 / 2` role-based tab split | Retained unchanged & approved |

---

## 🔗 Related Links
- **Validation Records:** [`Meeting 4.docx`](../Meeting%20Minutes/Meeting%204.docx) · [`Meeting 5.docx`](../Meeting%20Minutes/Meeting%205.docx)
- **Live Interactive Prototype (Hatchable):** [https://smile-dental-clinic.hatchable.site/#top](https://smile-dental-clinic.hatchable.site/#top)
