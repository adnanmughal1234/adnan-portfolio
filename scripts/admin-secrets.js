/**
 * Prints fresh secret values for the admin panel:  npm run admin:secrets
 * Put them in Vercel → Settings → Environment Variables (and .env.local for local use).
 * Nothing is saved or sent anywhere.
 */
const crypto = require("crypto");

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const base32 = (buf) => {
  let bits = "";
  for (const b of buf) bits += b.toString(2).padStart(8, "0");
  let out = "";
  for (let i = 0; i + 5 <= bits.length; i += 5) out += alphabet[parseInt(bits.slice(i, i + 5), 2)];
  return out;
};
const words = ["studio", "desk", "panel", "console", "lab", "hub", "base", "room"];
const pick = words[crypto.randomInt(words.length)];
const adminPath = `/${pick}-${crypto.randomBytes(6).toString("hex")}`;
const password = crypto.randomBytes(18).toString("base64").replace(/[+/=]/g, "").slice(0, 20) + "!7";
const totp = base32(crypto.randomBytes(20));
const label = encodeURIComponent("Portfolio Admin");

console.log(`
Copy these into Vercel → Project → Settings → Environment Variables
(and into .env.local to use them on this computer). Keep them private.

ADMIN_PASSWORD=${password}
ADMIN_TOTP_SECRET=${totp}

2-step login: open Google Authenticator / Microsoft Authenticator → "+" →
"Enter a setup key" → paste ADMIN_TOTP_SECRET above (time based).
Or open this link on your phone:
otpauth://totp/${label}?secret=${totp}&issuer=${label}&period=30&digits=6

Admin address: https://<your-site>/admin-adnan by default. Change it from the
admin panel (Sections & SEO → Admin address). A hard-to-guess idea: ${adminPath}
`);
