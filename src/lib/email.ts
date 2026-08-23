const BRAND = "Exegesis Adullam Educational Consult";

export function appUrl(): string {
  const configured = process.env.APP_URL;
  if (configured) return configured.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

async function send(to: string, subject: string, html: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? "Exegesis Adullam <onboarding@resend.dev>";

  if (!apiKey) {
    console.warn(`[email] RESEND_API_KEY not set — skipping "${subject}" to ${to}`);
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to, subject, html }),
  });

  if (!response.ok) {
    console.error(`[email] Resend rejected "${subject}" (${response.status})`);
  }
}

function layout(heading: string, body: string, buttonLabel: string, link: string): string {
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;color:#0f172a">
  <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#b91c1c;margin:0 0 8px">${BRAND}</p>
  <h1 style="font-size:20px;margin:0 0 12px">${heading}</h1>
  <p style="font-size:15px;line-height:1.6;margin:0 0 20px">${body}</p>
  <p style="margin:0 0 20px"><a href="${link}" style="background:#b91c1c;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">${buttonLabel}</a></p>
  <p style="font-size:13px;color:#475569;margin:0 0 8px">Or paste this link into your browser:</p>
  <p style="font-size:13px;word-break:break-all;color:#475569;margin:0">${link}</p>
</div>`;
}

export async function sendVerificationEmail(to: string, name: string, token: string): Promise<void> {
  const link = `${appUrl()}/verify-email/confirm?token=${token}`;
  await send(
    to,
    "Confirm your email — Exegesis Adullam Classroom",
    layout(
      `Welcome, ${name}`,
      "Confirm this email address to activate your classroom account. The link expires in 24 hours.",
      "Confirm my email",
      link,
    ),
  );
}

export async function sendPasswordResetEmail(to: string, name: string, token: string): Promise<void> {
  const link = `${appUrl()}/reset-password?token=${token}`;
  await send(
    to,
    "Reset your password — Exegesis Adullam Classroom",
    layout(
      `Hello, ${name}`,
      "We received a request to reset your classroom password. The link expires in 1 hour. If you did not request this, ignore this email.",
      "Choose a new password",
      link,
    ),
  );
}
