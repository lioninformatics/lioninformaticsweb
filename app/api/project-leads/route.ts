import { NextResponse } from "next/server";
import { sendProjectLeadEmails, type ProjectLeadEmailData } from "@/lib/email/project-lead";
import { getSupabaseRestHeaders, getSupabaseUrl } from "@/lib/supabase-rest";

export const runtime = "nodejs";

type ProjectLeadPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  role?: string;
  sector?: string;
  companySize?: string;
  projectTypes?: string[];
  objective?: string;
  currentSituation?: string;
  integrations?: string[];
  platforms?: string[];
  usersCount?: string;
  urgency?: string;
  budget?: string;
  timeline?: string;
  hasRfp?: boolean;
  message?: string;
  privacy?: boolean;
};

const requiredTextFields: (keyof ProjectLeadPayload)[] = [
  "name",
  "company",
  "email",
  "sector",
  "objective",
  "timeline",
  "message"
];

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as ProjectLeadPayload | null;

  if (!payload) {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const missingField = requiredTextFields.find((field) => {
    const value = payload[field];
    return typeof value !== "string" || value.trim().length === 0;
  });

  if (missingField) {
    return NextResponse.json(
      { ok: false, error: `Missing required field: ${missingField}` },
      { status: 400 }
    );
  }

  if (!payload.privacy) {
    return NextResponse.json(
      { ok: false, error: "Contact consent is required" },
      { status: 400 }
    );
  }

  if (!Array.isArray(payload.projectTypes) || payload.projectTypes.length === 0) {
    return NextResponse.json(
      { ok: false, error: "At least one project type is required" },
      { status: 400 }
    );
  }

  const lead = {
    source: "lioninformatics-web",
    name: payload.name?.trim(),
    company: payload.company?.trim(),
    email: payload.email?.trim().toLowerCase(),
    phone: payload.phone?.trim() || null,
    role: payload.role?.trim() || null,
    sector: payload.sector?.trim(),
    company_size: payload.companySize ?? null,
    project_types: payload.projectTypes ?? [],
    objective: payload.objective?.trim(),
    current_situation: payload.currentSituation?.trim() || null,
    integrations: payload.integrations ?? [],
    platforms: payload.platforms ?? [],
    users_count: payload.usersCount ?? null,
    urgency: payload.urgency ?? null,
    budget: payload.budget ?? null,
    timeline: payload.timeline?.trim(),
    has_rfp: Boolean(payload.hasRfp),
    message: payload.message?.trim(),
    metadata: {
      userAgent: request.headers.get("user-agent"),
      referrer: request.headers.get("referer")
    }
  };

  const supabaseUrl = getSupabaseUrl();
  const headers = getSupabaseRestHeaders("return=representation");
  const leadsTable = process.env.SUPABASE_LEADS_TABLE ?? "project_leads";
  let storedLead: { id?: string; created_at?: string } | null = null;
  let stored = false;

  if (supabaseUrl && headers) {
    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/${leadsTable}`, {
      method: "POST",
      headers,
      body: JSON.stringify(lead)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { ok: false, error: "Supabase insert failed", details: errorText },
        { status: 502 }
      );
    }

    const rows = (await response.json().catch(() => [])) as { id?: string; created_at?: string }[];
    storedLead = rows[0] ?? null;
    stored = true;
  }

  const emailLead: ProjectLeadEmailData = {
    id: storedLead?.id,
    createdAt: storedLead?.created_at,
    source: lead.source,
    name: lead.name ?? "",
    company: lead.company ?? "",
    email: lead.email ?? "",
    phone: lead.phone,
    role: lead.role,
    sector: lead.sector ?? "",
    companySize: lead.company_size,
    projectTypes: lead.project_types,
    objective: lead.objective ?? "",
    currentSituation: lead.current_situation,
    integrations: lead.integrations,
    platforms: lead.platforms,
    usersCount: lead.users_count,
    urgency: lead.urgency,
    budget: lead.budget,
    timeline: lead.timeline ?? "",
    hasRfp: lead.has_rfp,
    message: lead.message ?? ""
  };
  const emailResult = await sendProjectLeadEmails(emailLead);

  if (!emailResult.client.ok) {
    console.error("Client lead confirmation email failed", emailResult.client.error);
    return NextResponse.json(
      {
        ok: false,
        stored,
        error: "Client confirmation email failed",
        message: smtpErrorMessage(emailResult.client.error, "cliente"),
        email: {
          admin: emailResult.admin.ok,
          client: false,
          configured: emailResult.client.configured
        }
      },
      { status: 502 }
    );
  }

  if (!emailResult.admin.ok) {
    console.error("Admin lead notification email failed", emailResult.admin.error);
    return NextResponse.json(
      {
        ok: false,
        stored,
        error: "Admin notification email failed",
        message: smtpErrorMessage(emailResult.admin.error, "interno"),
        email: {
          admin: false,
          client: true,
          configured: emailResult.admin.configured
        }
      },
      { status: 502 }
    );
  }

  if (!stored && !emailResult.admin.ok && !emailResult.client.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Lead was not stored and SMTP delivery failed",
        email: emailResult
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    stored,
    configured: Boolean(supabaseUrl && headers),
    email: {
      admin: emailResult.admin.ok,
      client: emailResult.client.ok,
      configured: emailResult.admin.configured || emailResult.client.configured
    }
  });
}

function smtpErrorMessage(error: string | undefined, target: "cliente" | "interno") {
  if (error?.toLowerCase().includes("relay access denied")) {
    return "El servidor SMTP rechazó el envío externo: Relay access denied. Revisa que SMTP_USER/SMTP_PASS estén cargados y que no-reply@lioninformatics.com esté autorizado como remitente.";
  }

  if (error?.toLowerCase().includes("auth credentials are missing")) {
    return "Faltan credenciales SMTP. Define SMTP_USER y SMTP_PASS en .env.local y reinicia el servidor.";
  }

  return target === "cliente"
    ? "No se pudo enviar el correo de confirmación al cliente. Revisa la configuración SMTP."
    : "No se pudo enviar el aviso interno a info@lioninformatics.com. Revisa la configuración SMTP.";
}
