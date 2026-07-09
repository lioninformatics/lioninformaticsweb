import { NextResponse } from "next/server";
import { sendProjectLeadTestEmail, type ProjectLeadEmailTemplate } from "@/lib/email/project-lead";
import { bearerTokenFromRequest, verifySupabaseAccessToken } from "@/lib/supabase-rest";

export const runtime = "nodejs";

const allowedTemplates = new Set<ProjectLeadEmailTemplate>([
  "client-confirmation",
  "admin-notification"
]);

export async function POST(request: Request) {
  const token = bearerTokenFromRequest(request);

  if (!token) {
    return NextResponse.json({ ok: false, error: "Missing bearer token" }, { status: 401 });
  }

  const auth = await verifySupabaseAccessToken(token);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    to?: string;
    template?: ProjectLeadEmailTemplate;
  } | null;

  const to = body?.to?.trim();
  const template = body?.template;

  if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
    return NextResponse.json({ ok: false, error: "Invalid test email recipient" }, { status: 400 });
  }

  if (!template || !allowedTemplates.has(template)) {
    return NextResponse.json({ ok: false, error: "Invalid email template" }, { status: 400 });
  }

  const result = await sendProjectLeadTestEmail({ to, template });

  if (!result.ok) {
    console.error("Admin email test failed", result.error);
    return NextResponse.json(
      {
        ok: false,
        error: result.error ?? "SMTP test failed"
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
