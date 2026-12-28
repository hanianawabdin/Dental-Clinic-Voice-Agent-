# Smile Dental Clinic: prototype source code

Live site: https://smile-dental-clinic.hatchable.site/

## Demo Login Credentials (Staff Portal)

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `PDk8jNarm68e` |
| **Receptionist** | `reception` | `uFfwRvmybqAJ` |
| **Doctor (Dr. Sana Malik)** | `Sana` | `drsanamalik` |

> *Note: These are demo credentials for evaluating the deployed prototype.*

## Files
- `public/index.html`: website, voice agent and staff portal
- `api/rpc.js`: booking, staff and alert logic
- `api/stt.js`, `api/tts.js`: speech to text and text to speech (Google Gemini)
- `lib/core.js`: database setup, time slots and password hashing
- `hatchable.toml`: hosting configuration
- `scripts/make-admin.mjs`: creates the first admin login

## Deploy on Hatchable
1. Create a Hatchable project and add these files with the same paths.
2. Add a `GEMINI_API_KEY` setting in the project configuration. Never commit the key.
3. Deploy, then open the site once so the database tables are created.
4. Run `node scripts/make-admin.mjs "your-password"` and run the printed SQL on the project database.
5. Sign in as `admin` and add the other staff logins.

This code runs on the Hatchable platform and will not run as a plain Node.js server.

## Note on the SRS
The prototype uses a different technology stack from SRS V1.0. To check an appointment it also asks for the appointment number as well as the phone number.
