# Milestone 3 — Smile Dental Clinic (AI Voice Agent)

**Course:** CSC-331 — Software Engineering (Complex Computing Problem, Milestone 3)  
**Institution:** Namal University, Mianwali — Department of Computer Science  
**Requirement Provider:** Mr. Muhammad Huzaifa, CEO, Cortex Digital Systems Pvt Ltd  
**Interactive Prototype (Live Demo):** https://smile-dental-clinic.hatchable.site/  
**GitHub Repository:** https://github.com/hanianawabdin/Dental-Clinic-Voice-Agent-

---

## Overview

This folder contains the complete Milestone 3 system design artifacts for the **Smile Dental Clinic — AI Voice Agent** project. The design translates the approved **SRS Version 1.0** (42 FRs, 24 NFRs, 16 Business Rules, 11 normalized entities, and 8 enumerations) into behavioral and structural models, paper-based wireframes, a full Design Report, and an interactive web prototype hosted on Hatchable.

---

## Demo Login Credentials (Staff Portal)

Use the following credentials to access the role-based views in the interactive prototype:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `PDk8jNarm68e` |
| **Receptionist** | `reception` | `uFfwRvmybqAJ` |
| **Doctor (Dr. Sana Malik)** | `Sana` | `drsanamalik` |

> *Note: These are demo credentials strictly for evaluating the Milestone 3 prototype.*

---

## Folder Contents

```text
Milestone 3/
├── Design Report.pdf                    # Final Milestone 3 System Design Report (v1.0)
├── index.html                           # Single-page interactive web prototype (Hatchable)
├── Design Diagrams/                     # Complete UML & DFD diagrams (12 PDFs)
│   ├── Use Case Diagram.pdf             # 5 actors, 16 use cases (UC-01 to UC-16)
│   ├── Class Diagram.pdf                # 11 OOP classes, 8 enumerations & relationships
│   ├── UML Component Diagram.pdf        # 5-layer architecture & external cloud APIs
│   ├── DFD/                             # Data Flow Diagrams (Levels 0–2)
│   │   ├── DFD Level 0.pdf              # Context diagram (Process 0.0)
│   │   ├── DFD Level 1.pdf              # 6 core processes (1.0–6.0) & data stores (D1–D6)
│   │   └── DFD Level 2.pdf              # Decomposition of Process 3.0 (3.1–3.5)
│   ├── Sequence Diagram/                # Sequence Diagrams
│   │   ├── Sequence Diagram 1.pdf       # Voice appointment booking
│   │   ├── Sequence Diagram 2.pdf       # Reschedule / cancel (2-hour cutoff, BR-05)
│   │   └── Sequence Diagram 3.pdf       # Emergency red-flag triage & callback SLA
│   └── Activity Diagram/                # Activity Diagrams
│       ├── Activity Diagram 1.pdf       # Voice booking & slot check workflow
│       ├── Activity Diagram 2.pdf       # Emergency red-flag triage & escalation
│       └── Activity Diagram 3.pdf       # Reschedule / cancel (2-hour cutoff)
├── Paper Based Prototype/               # RP-approved SRS-V1 paper-based wireframes
│   ├── Patient Portal.jpg               # Sheet 1: Home, Services, Voice/Booking, Manage/FAQ
│   └── Staff Portal.jpeg                # Sheet 2: Staff Login, Admin/Receptionist & Doctor views
└── README.md
