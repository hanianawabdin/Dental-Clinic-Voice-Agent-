# Software-Engineering-Project
# Dental Clinic Voice Agent

**Live demo:** https://smile-dental-clinic.hatchable.site/

## About the Project
Many small dental clinics still book appointments over the phone.
The receptionist can talk to only one person at a time, and patients
often forget their appointments.
Our project is a voice agent for a dental clinic. The patient talks to
it in English or Urdu on a web page, like a voice message. There is no
phone call, the patient does not dial any number. It can book, change
and cancel appointments. It also keeps the status of each appointment,
makes reminder lists for the staff, and passes emergency calls to the
receptionist.
The agent can detect English or Urdu by itself, and the patient can
also change the language with a button. It understands mixed
Urdu-English speech too. Before a call is recorded, the agent asks
for the patient's permission.
The clinic has three roles: Admin, Receptionist and Doctor. The doctor
has a separate schedule view. The length of an appointment depends on
the service, and the doctor's leave and holidays are blocked
automatically. If the selected doctor is not free, the agent offers
the next available doctor.
For an emergency, like chest pain, difficulty in breathing, severe
bleeding, unconsciousness or stroke symptoms, the agent creates a
callback alert and tells the patient to call emergency services.
This is our project for CSC-331 at Namal University, Mianwali.
Requirement Provider: Muhammad Huzaifa, Cortex Digital Systems Pvt Ltd
Tools We Use
- Website: React, Vite, Tailwind CSS
- Voice: Vapi, Deepgram, ElevenLabs, Uplift AI
- AI model: GPT-4o-mini
- Server: Python, FastAPI, SQLAlchemy, APScheduler
- Database: PostgreSQL
- Testing: pytest, Postman
- Hosting: Render or Railway, Vercel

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
- Milestone 3 - our clinic website prototype (`index.html`) and live demo link
- Meeting Minutes - meeting notes containing client's requirements as well as meeting duration
- Requirement Provider Document (`Dental_Voice_Agent_Requirements.pdf`) - initial system requirements, architecture, DFD, ERD, and prototype build plan provided by the Requirement Provider
