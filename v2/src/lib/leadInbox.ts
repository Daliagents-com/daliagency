// Purpose: Server-only destination for form leads; never rendered on the site.
// Why: the public hello@ inbox rejected mail (554 Relay access denied,
// Resend log 2026-11-17), so every lead was lost. LEAD_INBOX_EMAIL
// routes leads to a working inbox; the brand address stays the fallback.
import { daliContactEmail } from "@/lib/contact";

export function leadInboxEmail(): string {
  return process.env.LEAD_INBOX_EMAIL?.trim() || daliContactEmail;
}
