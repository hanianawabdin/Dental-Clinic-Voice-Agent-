# Software-Engineering-Project
# Dental Clinic Voice Agent

## About the Project
Many small dental clinics still book appointments over the phone.
The receptionist can talk to only one person at a time, calls after hours are missed, and patients often forget their appointments.

Our project is a browser-based AI voice agent for a dental clinic. The patient talks to it in English or Urdu on a web page using their microphone. It books, reschedules, and cancels appointments with slot conflict protection, tracks appointment status (Booked, Arrived, Completed, Cancelled, No-show), prepares 24-hour reminder and 6-month recall lists for staff, logs call transcripts and summaries, and escalates emergencies or confusing calls to a callback alert for the receptionist.

This is our project for CSC-331 Software Engineering at Namal University, Mianwali.

Requirement Provider: Muhammad Huzaifa, Cortex Digital Systems Pvt Ltd

## Tools We Use
- Website: React, Vite, Tailwind CSS, Vapi Web SDK
- Voice & AI: Vapi, Deepgram (English STT), ElevenLabs (English TTS), Uplift AI (Urdu Scribe STT & TTS), OpenAI GPT-4o-mini
- Server & Background Jobs: Python, FastAPI, SQLAlchemy, APScheduler
- Database: PostgreSQL (SQLite for local development)
- Testing & Dev Tools: pytest, Postman, ngrok
- Hosting: Render or Railway (backend), Vercel (frontend)

## Team
| Name | Roll No |
|------|---------|
| Adeel Ahmad Subhani | 02 |
| Hania Nawab | 17 |
| Muhammad Rehan | 39 |
| Raheela Aziz | 47 |

## What Is in This Repository
- Milestone 1 - our project proposal
- Milestone 2 - our project SRS document and use case diagram
- Meeting Minutes - meeting notes containing client's requirements as well as meeting duration
- Requirement Provider Document (`Dental_Voice_Agent_Requirements.pdf`) - initial system requirements, architecture, DFD, ERD, and prototype build plan provided by the Requirement Provider
