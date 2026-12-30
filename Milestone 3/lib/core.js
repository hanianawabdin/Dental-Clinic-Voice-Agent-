import { db } from "hatchable";

let ready = false;
export async function ensure() {
  if (ready) return;
  const q = [
    "CREATE TABLE IF NOT EXISTS doctors (id SERIAL PRIMARY KEY, name TEXT NOT NULL, specialty TEXT, days TEXT NOT NULL, start_h INT NOT NULL, end_h INT NOT NULL, slot_min INT NOT NULL DEFAULT 30, active BOOLEAN NOT NULL DEFAULT TRUE)",
    "CREATE TABLE IF NOT EXISTS appointments (id SERIAL PRIMARY KEY, no TEXT UNIQUE, doctor_id INT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT, date TEXT NOT NULL, time TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'Booked', created_at TIMESTAMPTZ DEFAULT now())",
    "CREATE UNIQUE INDEX IF NOT EXISTS uq_slot ON appointments (doctor_id, date, time) WHERE status <> 'Cancelled'",
    "CREATE TABLE IF NOT EXISTS alerts (id SERIAL PRIMARY KEY, phone TEXT, reason TEXT, status TEXT NOT NULL DEFAULT 'open', created_at TIMESTAMPTZ DEFAULT now())",
    "CREATE TABLE IF NOT EXISTS staff (username TEXT PRIMARY KEY, salt TEXT NOT NULL, hash TEXT NOT NULL, role TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, username TEXT NOT NULL, role TEXT NOT NULL, exp BIGINT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS call_logs (id SERIAL PRIMARY KEY, lang TEXT, secs INT, outcome TEXT, transcript TEXT, created_at TIMESTAMPTZ DEFAULT now())",
    "CREATE TABLE IF NOT EXISTS clinic (id INT PRIMARY KEY, address TEXT, hours TEXT, fee TEXT, rules TEXT)",
    "INSERT INTO clinic (id) VALUES (1) ON CONFLICT DO NOTHING",
    "ALTER TABLE staff ADD COLUMN IF NOT EXISTS doctor_id INT",
    "CREATE TABLE IF NOT EXISTS leaves (id SERIAL PRIMARY KEY, doctor_id INT, start_date TEXT NOT NULL, end_date TEXT NOT NULL, reason TEXT)",
    "CREATE TABLE IF NOT EXISTS services (id SERIAL PRIMARY KEY, name TEXT UNIQUE NOT NULL, duration_min INT NOT NULL DEFAULT 30, active BOOLEAN NOT NULL DEFAULT TRUE)",
    "ALTER TABLE appointments ADD COLUMN IF NOT EXISTS service_id INT",
    "ALTER TABLE appointments ADD COLUMN IF NOT EXISTS dur INT NOT NULL DEFAULT 30",
    "ALTER TABLE clinic ADD COLUMN IF NOT EXISTS remind_2h BOOLEAN NOT NULL DEFAULT FALSE",
    "CREATE TABLE IF NOT EXISTS reminder_marks (appt_id INT NOT NULL, kind TEXT NOT NULL, marked_by TEXT, marked_at TIMESTAMPTZ DEFAULT now(), PRIMARY KEY (appt_id, kind))",
    "ALTER TABLE reminder_marks ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'Done'",
    "ALTER TABLE reminder_marks ADD COLUMN IF NOT EXISTS note TEXT",
    "ALTER TABLE reminder_marks ADD COLUMN IF NOT EXISTS attempts INT NOT NULL DEFAULT 0",
    "ALTER TABLE alerts ADD COLUMN IF NOT EXISTS handled_by TEXT",
    "ALTER TABLE alerts ADD COLUMN IF NOT EXISTS handled_at TIMESTAMPTZ",
    "ALTER TABLE alerts ADD COLUMN IF NOT EXISTS note TEXT",
  ];
  for (const s of q) await db.query(s);
  const { rows } = await db.query("SELECT count(*)::int AS n FROM doctors");
  if (rows[0].n === 0) {
    await db.query("INSERT INTO doctors (name, specialty, days, start_h, end_h, slot_min) VALUES ('Dr. Sana Malik','General Dentist','1,2,3,4,5,6',17,21,30)");
    await db.query("INSERT INTO doctors (name, specialty, days, start_h, end_h, slot_min) VALUES ('Dr. Ahmed Raza','Orthodontist','1,3,5',16,20,30)");
    await db.query("INSERT INTO doctors (name, specialty, days, start_h, end_h, slot_min) VALUES ('Dr. Ayesha Khan','Endodontist','2,4,6',17,21,30)");
  }
  const sv = await db.query("SELECT count(*)::int AS n FROM services");
  if (sv.rows[0].n === 0) await db.query("INSERT INTO services (name,duration_min) VALUES ('Checkup',30),('Scaling & Cleaning',45),('Filling',30),('Whitening',60),('Braces Consultation',30),('Root Canal',60)");
  // Default staff logins are not published. Create the first admin directly in your own database.
  // Blocks overlapping appointments for one dentist, even when two bookings arrive at the same moment.
  try { await db.query("ALTER TABLE appointments ADD CONSTRAINT no_overlap EXCLUDE USING gist (int8range((doctor_id::bigint*1000000000 + (split_part(date,'-',1)::bigint*372 + split_part(date,'-',2)::bigint*31 + split_part(date,'-',3)::bigint)*1440 + split_part(time,':',1)::bigint*60 + split_part(time,':',2)::bigint), (doctor_id::bigint*1000000000 + (split_part(date,'-',1)::bigint*372 + split_part(date,'-',2)::bigint*31 + split_part(date,'-',3)::bigint)*1440 + split_part(time,':',1)::bigint*60 + split_part(time,':',2)::bigint) + dur) WITH &&) WHERE (status <> 'Cancelled')"); } catch (e) { /* already added */ }
  ready = true;
}

// Pakistan time (UTC+5) as 'YYYY-MM-DDTHH:MM'
export const nowPK = (offMin = 0) => new Date(Date.now() + 5 * 3600e3 + offMin * 60e3).toISOString().slice(0, 16);

export async function hashPw(pw, saltHex) {
  const enc = new TextEncoder();
  const salt = Uint8Array.from(saltHex.match(/../g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return [...new Uint8Array(bits)].map(b => b.toString(16).padStart(2, "0")).join("");
}
export const rand = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, "0")).join("");

export async function slotsFor(doctor, date, dur = 30, skipId = 0) {
  const dow = new Date(date + "T00:00:00Z").getUTCDay();
  if (!doctor.days.split(",").map(Number).includes(dow)) return [];
  if ((await db.query("SELECT 1 FROM leaves WHERE (doctor_id IS NULL OR doctor_id=$1) AND start_date<=$2 AND end_date>=$2 LIMIT 1", [doctor.id, date])).rows.length) return [];
  const { rows } = await db.query("SELECT time, dur FROM appointments WHERE doctor_id=$1 AND date=$2 AND status<>'Cancelled' AND id<>$3", [doctor.id, date, skipId]);
  const busy = rows.map(r => { const [h, m] = r.time.split(":").map(Number); return [h * 60 + m, h * 60 + m + r.dur]; });
  const out = [], now = nowPK();
  for (let m = doctor.start_h * 60; m + dur <= doctor.end_h * 60; m += doctor.slot_min) {
    const t = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
    if (!busy.some(([a, b]) => m < b && m + dur > a) && date + "T" + t > now) out.push(t);
  }
  return out;
}