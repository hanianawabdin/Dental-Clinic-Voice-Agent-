// Usage: node scripts/make-admin.mjs "a-strong-password"
// Prints the SQL that creates (or resets) the admin login.
import { webcrypto as crypto } from "node:crypto";
const pw = process.argv[2] || "";
if (pw.length < 8) { console.error("Use a password of at least 8 characters."); process.exit(1); }
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
const hex = b => Buffer.from(b).toString("hex");
console.log(`INSERT INTO staff (username,salt,hash,role) VALUES ('admin','${hex(salt)}','${hex(bits)}','admin') ON CONFLICT (username) DO UPDATE SET salt=EXCLUDED.salt, hash=EXCLUDED.hash;`);
