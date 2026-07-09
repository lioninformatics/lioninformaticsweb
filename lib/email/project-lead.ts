import { sendSmtpEmail } from "./smtp";

export type ProjectLeadEmailTemplate = "client-confirmation" | "admin-notification";

export type ProjectLeadEmailData = {
  id?: string;
  createdAt?: string;
  name: string;
  company: string;
  email: string;
  phone?: string | null;
  role?: string | null;
  sector: string;
  companySize?: string | null;
  projectTypes: string[];
  objective: string;
  currentSituation?: string | null;
  integrations: string[];
  platforms: string[];
  usersCount?: string | null;
  urgency?: string | null;
  budget?: string | null;
  timeline: string;
  hasRfp: boolean;
  message: string;
  source: string;
};

export async function sendProjectLeadEmails(lead: ProjectLeadEmailData) {
  const notifyEmails = Array.from(
    new Set(
      ["info@lioninformatics.com", ...(process.env.LEADS_NOTIFY_EMAIL ?? "").split(",")]
        .map((email) => email.trim())
        .filter(Boolean)
    )
  );
  const adminSubject = `Nuevo cliente interesado - ${lead.company}`;
  const clientSubject = "Hemos recibido tu solicitud en Lion Informatics";

  const [admin, client] = await Promise.all([
    sendSmtpEmail({
      to: notifyEmails,
      subject: adminSubject,
      replyTo: lead.email,
      text: buildAdminText(lead),
      html: buildProjectLeadEmailHtml("admin-notification", lead)
    }),
    sendSmtpEmail({
      to: lead.email,
      subject: clientSubject,
      text: buildClientText(lead),
      html: buildProjectLeadEmailHtml("client-confirmation", lead)
    })
  ]);

  return { admin, client };
}

export async function sendProjectLeadTestEmail({
  to,
  template
}: {
  to: string;
  template: ProjectLeadEmailTemplate;
}) {
  const lead = buildSampleLead();
  const subject =
    template === "client-confirmation"
      ? "[Prueba] Hemos recibido tu solicitud en Lion Informatics"
      : "[Prueba] Nuevo cliente interesado - Impress Magic";

  return sendSmtpEmail({
    to,
    subject,
    replyTo: template === "admin-notification" ? lead.email : undefined,
    text: template === "client-confirmation" ? buildClientText(lead) : buildAdminText(lead),
    html: buildProjectLeadEmailHtml(template, lead)
  });
}

export function buildLeadPlainText(lead: ProjectLeadEmailData) {
  return [
    `Nombre: ${lead.name}`,
    `Empresa: ${lead.company}`,
    `Email: ${lead.email}`,
    `Teléfono: ${lead.phone || "No indicado"}`,
    `Cargo: ${lead.role || "No indicado"}`,
    `Sector: ${lead.sector}`,
    `Tamaño: ${lead.companySize || "No indicado"}`,
    `Tipo de proyecto: ${lead.projectTypes.join(", ") || "No indicado"}`,
    "",
    `Objetivo: ${lead.objective}`,
    `Situación actual: ${lead.currentSituation || "No indicada"}`,
    `Integraciones: ${lead.integrations.join(", ") || "No indicado"}`,
    `Plataformas: ${lead.platforms.join(", ") || "No indicado"}`,
    `Usuarios previstos: ${lead.usersCount || "No indicado"}`,
    "",
    `Prioridad: ${lead.urgency || "No indicada"}`,
    `Presupuesto: ${lead.budget || "No indicado"}`,
    `Plazo: ${lead.timeline}`,
    `Tiene briefing/RFP: ${lead.hasRfp ? "Sí" : "No"}`,
    "",
    `Notas: ${lead.message}`
  ].join("\n");
}

function buildAdminText(lead: ProjectLeadEmailData) {
  return [
    "Ha llegado un nuevo lead desde lioninformatics.com.",
    lead.id ? `ID: ${lead.id}` : null,
    lead.createdAt ? `Fecha: ${lead.createdAt}` : null,
    "",
    buildLeadPlainText(lead)
  ]
    .filter(Boolean)
    .join("\n");
}

function buildClientText(lead: ProjectLeadEmailData) {
  return [
    `Hola ${lead.name},`,
    "",
    "Hemos recibido tu solicitud en Lion Informatics.",
    "Tu proyecto está siendo revisado y pronto contactaremos contigo para valorar el alcance, prioridades e integraciones necesarias.",
    "",
    "Resumen recibido:",
    `Empresa: ${lead.company}`,
    `Objetivo: ${lead.objective}`,
    `Tipo de proyecto: ${lead.projectTypes.join(", ")}`,
    `Plazo objetivo: ${lead.timeline}`,
    "",
    "Gracias por contactar con Lion Informatics."
  ].join("\n");
}

export function buildProjectLeadEmailHtml(
  template: ProjectLeadEmailTemplate,
  lead: ProjectLeadEmailData
) {
  const isClient = template === "client-confirmation";
  const title = isClient ? "Solicitud recibida" : "Nuevo cliente interesado";
  const eyebrow = isClient ? "Confirmación de proyecto" : "Lead entrante";
  const intro = isClient
    ? `Hola ${escapeHtml(lead.name)}, hemos recibido tu solicitud. El equipo de Lion Informatics revisará el alcance y contactará contigo pronto.`
    : "Ha llegado una nueva solicitud desde lioninformatics.com. Revisa los datos y prioriza el siguiente contacto.";
  const summary: [string, string | null | undefined][] = isClient
    ? [
        ["Empresa", lead.company],
        ["Objetivo", lead.objective],
        ["Tipo de proyecto", lead.projectTypes.join(", ")],
        ["Plazo objetivo", lead.timeline]
      ]
    : [
        ["Nombre", lead.name],
        ["Empresa", lead.company],
        ["Email", lead.email],
        ["Teléfono", lead.phone],
        ["Tipo de proyecto", lead.projectTypes.join(", ")],
        ["Objetivo", lead.objective],
        ["Prioridad", lead.urgency],
        ["Presupuesto", lead.budget],
        ["Plazo", lead.timeline]
      ];
  const details: [string, string | null | undefined][] = isClient
    ? [
        ["Situación actual", lead.currentSituation],
        ["Integraciones", lead.integrations.join(", ")],
        ["Plataformas", lead.platforms.join(", ")],
        ["Notas", lead.message]
      ]
    : [
        ["ID", lead.id],
        ["Fecha", lead.createdAt],
        ["Cargo", lead.role],
        ["Sector", lead.sector],
        ["Tamaño", lead.companySize],
        ["Situación actual", lead.currentSituation],
        ["Integraciones", lead.integrations.join(", ")],
        ["Plataformas", lead.platforms.join(", ")],
        ["Usuarios previstos", lead.usersCount],
        ["Briefing/RFP", lead.hasRfp ? "Sí" : "No"],
        ["Notas", lead.message]
      ];
  const ctaLabel = isClient ? "Responder a Lion Informatics" : "Contactar con el lead";
  const ctaHref = isClient
    ? "mailto:info@lioninformatics.com"
    : `mailto:${encodeURIComponent(lead.email)}`;

  return layoutHtml({
    eyebrow,
    title,
    intro,
    ctaLabel,
    ctaHref,
    summary,
    details,
    mode: template
  });
}

function layoutHtml({
  eyebrow,
  title,
  intro,
  ctaLabel,
  ctaHref,
  summary,
  details,
  mode
}: {
  eyebrow: string;
  title: string;
  intro: string;
  ctaLabel: string;
  ctaHref: string;
  summary: [string, string | null | undefined][];
  details: [string, string | null | undefined][];
  mode: ProjectLeadEmailTemplate;
}) {
  const visibleSummary = summary.filter(([, value]) => value && value.trim().length > 0);
  const visibleDetails = details.filter(([, value]) => value && value.trim().length > 0);
  const accent = mode === "client-confirmation" ? "#0071e3" : "#1d1d1f";
  const accentSoft = mode === "client-confirmation" ? "#e8f2ff" : "#f5f5f7";

  return `<!doctype html>
<html>
  <body style="margin:0;background:#f5f5f7;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#1d1d1f;">
    <div style="display:none;max-height:0;overflow:hidden;color:transparent;opacity:0;">${escapeHtml(intro)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:720px;background:#ffffff;border:1px solid #e8e8ed;border-radius:8px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,0.08);">
            <tr>
              <td style="background:#000000;padding:22px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <div style="font-size:18px;line-height:1;font-weight:800;color:#ffffff;letter-spacing:0;">Lion Informatics</div>
                      <div style="margin-top:7px;font-size:12px;line-height:1.3;color:#a1a1a6;">Software moderno para empresas</div>
                    </td>
                    <td align="right">
                      <span style="display:inline-block;padding:7px 10px;border:1px solid rgba(255,255,255,0.22);border-radius:8px;color:#ffffff;font-size:12px;font-weight:700;">${escapeHtml(eyebrow)}</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:30px 24px 20px;">
                <div style="display:inline-block;margin-bottom:14px;padding:6px 9px;border-radius:8px;background:${accentSoft};color:${accent};font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.02em;">${escapeHtml(eyebrow)}</div>
                <h1 style="margin:0 0 12px;font-size:32px;line-height:1.08;font-weight:800;color:#1d1d1f;letter-spacing:0;">${escapeHtml(title)}</h1>
                <p style="margin:0;color:#515154;font-size:16px;line-height:1.62;">${intro}</p>
                <div style="margin-top:22px;">
                  <a href="${ctaHref}" style="display:inline-block;background:#0071e3;color:#ffffff;text-decoration:none;border-radius:8px;padding:12px 16px;font-size:14px;font-weight:800;">${escapeHtml(ctaLabel)}</a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e8e8ed;border-radius:8px;overflow:hidden;">
                  ${visibleSummary
      .map(
        ([label, value]) => `<tr>
                    <td style="width:190px;padding:13px 14px;border-top:1px solid #e8e8ed;background:#fbfbfd;color:#6e6e73;font-size:12px;font-weight:800;text-transform:uppercase;vertical-align:top;">${escapeHtml(label)}</td>
                    <td style="padding:13px 14px;border-top:1px solid #e8e8ed;color:#1d1d1f;font-size:15px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(value ?? "")}</td>
                  </tr>`
      )
      .join("")}
                </table>
              </td>
            </tr>
            ${
              visibleDetails.length > 0
                ? `<tr>
              <td style="padding:0 24px 28px;">
                <h2 style="margin:0 0 12px;color:#1d1d1f;font-size:16px;line-height:1.25;">Detalles adicionales</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                  ${visibleDetails
                    .map(
                      ([label, value]) => `<tr>
                    <td style="width:190px;padding:11px 0;border-top:1px solid #e8e8ed;color:#6e6e73;font-size:12px;font-weight:800;text-transform:uppercase;vertical-align:top;">${escapeHtml(label)}</td>
                    <td style="padding:11px 0;border-top:1px solid #e8e8ed;color:#1d1d1f;font-size:14px;line-height:1.55;white-space:pre-wrap;">${escapeHtml(value ?? "")}</td>
                  </tr>`
                    )
                    .join("")}
                </table>
              </td>
            </tr>`
                : ""
            }
            <tr>
              <td style="padding:18px 24px;background:#fbfbfd;border-top:1px solid #e8e8ed;color:#86868b;font-size:12px;line-height:1.5;">
                Este correo ha sido enviado por Lion Informatics desde no-reply@lioninformatics.com. Para cualquier consulta, escribe a info@lioninformatics.com.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildSampleLead(): ProjectLeadEmailData {
  return {
    id: "test-lead",
    createdAt: new Date().toISOString(),
    source: "lion-admin-test",
    name: "Samuel Duque Puchi",
    company: "Impress Magic",
    email: "cliente@example.com",
    phone: "+34 600 000 000",
    role: "Dirección",
    sector: "Servicios profesionales",
    companySize: "1-10",
    projectTypes: ["Software a medida", "E-commerce o marketplace"],
    objective:
      "Crear una plataforma web para personalizar productos, seleccionar tiempos de entrega, pagar online y enviar pedidos a taller.",
    currentSituation:
      "El proceso actual combina solicitudes manuales, validación por email y preparación interna del pedido.",
    integrations: ["Pagos", "Email/SMS", "Panel administrativo"],
    platforms: ["Web responsive", "Portal cliente", "API backend"],
    usersCount: "50-500",
    urgency: "Este trimestre",
    budget: "5.000-15.000 €",
    timeline: "1-3 meses",
    hasRfp: false,
    message:
      "Prueba de diseño del correo. El objetivo es validar que el formato llega correctamente al cliente y al equipo interno."
  };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
