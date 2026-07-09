"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AppstoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  InboxOutlined,
  LockOutlined,
  LogoutOutlined,
  MailOutlined,
  MenuOutlined,
  PhoneOutlined,
  ReloadOutlined,
  SendOutlined,
  MoonOutlined,
  SunOutlined
} from "@ant-design/icons";
import { Button, Input, Select, Tag, message } from "antd";

type LeadStatus = "new" | "reviewing" | "contacted" | "closed";
type EmailTemplate = "client-confirmation" | "admin-notification";
type AdminSection = "leads" | "emails";
type AdminTheme = "dark" | "light";

type AdminLead = {
  id: string;
  created_at: string;
  updated_at?: string;
  read_at?: string | null;
  status?: LeadStatus;
  source: string;
  name: string;
  company: string;
  email: string;
  phone?: string | null;
  role?: string | null;
  sector: string;
  company_size?: string | null;
  project_types: string[];
  objective: string;
  current_situation?: string | null;
  integrations: string[];
  platforms: string[];
  users_count?: string | null;
  urgency?: string | null;
  budget?: string | null;
  timeline: string;
  has_rfp: boolean;
  message: string;
};

type Session = {
  access_token: string;
  refresh_token?: string;
  user?: {
    email?: string;
  };
};

const statusLabels: Record<LeadStatus, string> = {
  new: "Nuevo",
  reviewing: "Revisando",
  contacted: "Contactado",
  closed: "Cerrado"
};

const statusOptions = Object.entries(statusLabels).map(([value, label]) => ({
  value,
  label
}));

const emailTemplateOptions: { value: EmailTemplate; label: string }[] = [
  { value: "client-confirmation", label: "Confirmación al cliente" },
  { value: "admin-notification", label: "Nuevo cliente interesado" }
];

export default function LionAdminPage() {
  const [messageApi, contextHolder] = message.useMessage();
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [testSending, setTestSending] = useState(false);
  const [activeSection, setActiveSection] = useState<AdminSection>("leads");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("lion-admin-sidebar-collapsed") === "true";
  });
  const [theme, setTheme] = useState<AdminTheme>(() => {
    if (typeof window === "undefined") return "dark";
    const storedTheme = window.localStorage.getItem("lion-admin-theme");
    return storedTheme === "light" ? "light" : "dark";
  });
  const [testEmail, setTestEmail] = useState("");
  const [testTemplate, setTestTemplate] = useState<EmailTemplate>("client-confirmation");
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedLead = leads.find((lead) => lead.id === selectedId) ?? leads[0] ?? null;
  const supabaseReady =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  const metrics = useMemo(
    () => ({
      total: leads.length,
      unread: leads.filter((lead) => !lead.read_at).length,
      new: leads.filter((lead) => (lead.status ?? "new") === "new").length,
      contacted: leads.filter((lead) => (lead.status ?? "new") === "contacted").length
    }),
    [leads]
  );

  const signOut = useCallback(() => {
    window.localStorage.removeItem("lion-admin-session");
    setSession(null);
    setLeads([]);
    setSelectedId(null);
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem("lion-admin-session");
    if (!stored) return;

    try {
      // Restore the browser-only Supabase session after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSession(JSON.parse(stored) as Session);
    } catch {
      window.localStorage.removeItem("lion-admin-session");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("lion-admin-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("lion-admin-sidebar-collapsed", String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  const loadLeads = useCallback(
    async (token = session?.access_token) => {
      if (!token) return;
      setLoading(true);

      try {
        const response = await fetch("/api/admin/leads", {
          headers: {
            Authorization: `Bearer ${token}`
          },
          cache: "no-store"
        });

        if (!response.ok) {
          if (response.status === 401) signOut();
          throw new Error("Load failed");
        }

        const result = (await response.json()) as { leads?: AdminLead[] };
        setLeads(result.leads ?? []);
        setSelectedId((current) => current ?? result.leads?.[0]?.id ?? null);
      } catch {
        messageApi.error("No se pudieron cargar los leads.");
      } finally {
        setLoading(false);
      }
    },
    [messageApi, session?.access_token, signOut]
  );

  useEffect(() => {
    if (session?.access_token) {
      // Load the restored Supabase session once the client has the saved token.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void loadLeads(session.access_token);
    }
  }, [loadLeads, session?.access_token]);

  const signIn = async () => {
    if (!supabaseReady || !email.trim() || !password) return;
    setAuthLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")}/auth/v1/token?grant_type=password`,
        {
          method: "POST",
          headers: {
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      );

      if (!response.ok) {
        throw new Error("Auth failed");
      }

      const nextSession = (await response.json()) as Session;
      window.localStorage.setItem("lion-admin-session", JSON.stringify(nextSession));
      setSession(nextSession);
      setPassword("");
    } catch {
      messageApi.error("No se pudo iniciar sesión con Supabase.");
    } finally {
      setAuthLoading(false);
    }
  };

  const updateLead = async (lead: AdminLead, patch: { status?: LeadStatus; read?: boolean }) => {
    if (!session?.access_token) return;

    try {
      const response = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: lead.id, ...patch })
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      const result = (await response.json()) as { lead?: AdminLead };
      if (result.lead) {
        setLeads((current) => current.map((item) => (item.id === lead.id ? result.lead! : item)));
      } else {
        await loadLeads();
      }
    } catch {
      messageApi.error("No se pudo actualizar el lead.");
    }
  };

  const sendTestEmail = async () => {
    if (!session?.access_token || !testEmail.trim()) return;
    setTestSending(true);

    try {
      const response = await fetch("/api/admin/email-test", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          to: testEmail.trim(),
          template: testTemplate
        })
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(errorBody?.error || "Email test failed");
      }

      messageApi.success("Correo de prueba enviado.");
    } catch (error) {
      messageApi.error(
        error instanceof Error ? error.message : "No se pudo enviar el correo de prueba."
      );
    } finally {
      setTestSending(false);
    }
  };

  if (!session) {
    return (
      <main className="admin-shell admin-login-shell">
        {contextHolder}
        <section className="admin-login">
          <div className="admin-login-mark">
            <LockOutlined />
          </div>
          <h1>Lion Admin</h1>
          <p>Acceso privado al panel de leads de Lion Informatics.</p>
          {!supabaseReady && (
            <div className="admin-alert">
              Faltan `NEXT_PUBLIC_SUPABASE_URL` o `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
            </div>
          )}
          <Input
            size="large"
            type="email"
            value={email}
            autoComplete="email"
            placeholder="Email"
            onChange={(event) => setEmail(event.target.value)}
          />
          <Input.Password
            size="large"
            value={password}
            autoComplete="current-password"
            placeholder="Contraseña"
            onChange={(event) => setPassword(event.target.value)}
            onPressEnter={() => void signIn()}
          />
          <Button
            type="primary"
            size="large"
            loading={authLoading}
            disabled={!supabaseReady}
            onClick={() => void signIn()}
          >
            Entrar
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main
      className={`admin-shell admin-app-shell admin-theme-${theme} ${sidebarCollapsed ? "is-sidebar-collapsed" : ""}`}
    >
      {contextHolder}
      <AdminSidebar
        activeSection={activeSection}
        metrics={metrics}
        collapsed={sidebarCollapsed}
        userEmail={session.user?.email}
        onNavigate={setActiveSection}
        onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}
      />
      <section className="admin-main-panel">
        <header className="admin-topbar">
          <div>
            <span>Panel de control</span>
            <h1>{activeSection === "leads" ? "Leads" : "Emails"}</h1>
          </div>
          <div className="admin-topbar-actions">
            <span>{session.user?.email}</span>
            <Button
              icon={theme === "dark" ? <SunOutlined /> : <MoonOutlined />}
              onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? "Claro" : "Oscuro"}
            </Button>
            <Button icon={<LogoutOutlined />} onClick={signOut}>
              Salir
            </Button>
            {activeSection === "leads" && (
              <Button icon={<ReloadOutlined />} loading={loading} onClick={() => void loadLeads()}>
                Actualizar
              </Button>
            )}
          </div>
        </header>

        {activeSection === "leads" ? (
          <>
            <section className="admin-metrics" aria-label="Resumen de leads">
              <AdminMetric icon={<InboxOutlined />} label="Total" value={metrics.total} />
              <AdminMetric icon={<EyeOutlined />} label="Sin leer" value={metrics.unread} />
              <AdminMetric icon={<ClockCircleOutlined />} label="Nuevos" value={metrics.new} />
              <AdminMetric icon={<CheckCircleOutlined />} label="Contactados" value={metrics.contacted} />
            </section>

            <section className="admin-layout">
              <div className="admin-lead-list" aria-label="Listado de leads">
                {leads.length === 0 && (
                  <div className="admin-empty">
                    {loading ? "Cargando leads..." : "No hay leads todavía."}
                  </div>
                )}
                {leads.map((lead) => (
                  <button
                    type="button"
                    className={`admin-lead-item ${selectedLead?.id === lead.id ? "is-active" : ""}`}
                    key={lead.id}
                    onClick={() => {
                      setSelectedId(lead.id);
                      if (!lead.read_at) void updateLead(lead, { read: true });
                    }}
                  >
                    <span>
                      <strong>{lead.company}</strong>
                      <small>{lead.name}</small>
                    </span>
                    <Tag color={statusColor(lead.status ?? "new")}>{statusLabels[lead.status ?? "new"]}</Tag>
                    <p>{lead.objective}</p>
                    <time>{formatDate(lead.created_at)}</time>
                  </button>
                ))}
              </div>

              <article className="admin-lead-detail">
                {selectedLead ? (
                  <>
                    <div className="admin-detail-header">
                      <div>
                        <span>{formatDate(selectedLead.created_at)}</span>
                        <h2>{selectedLead.company}</h2>
                        <p>{selectedLead.objective}</p>
                      </div>
                      <Select
                        value={selectedLead.status ?? "new"}
                        options={statusOptions}
                        onChange={(value) => void updateLead(selectedLead, { status: value as LeadStatus })}
                      />
                    </div>

                    <div className="admin-contact-actions">
                      <a href={`mailto:${selectedLead.email}`}>
                        <MailOutlined />
                        {selectedLead.email}
                      </a>
                      {selectedLead.phone && (
                        <a href={`tel:${selectedLead.phone}`}>
                          <PhoneOutlined />
                          {selectedLead.phone}
                        </a>
                      )}
                    </div>

                    <div className="admin-detail-grid">
                      <LeadField label="Persona" value={selectedLead.name} />
                      <LeadField label="Cargo" value={selectedLead.role} />
                      <LeadField label="Sector" value={selectedLead.sector} />
                      <LeadField label="Tamaño" value={selectedLead.company_size} />
                      <LeadField label="Tipo de proyecto" value={selectedLead.project_types.join(", ")} />
                      <LeadField label="Plazo" value={selectedLead.timeline} />
                      <LeadField label="Prioridad" value={selectedLead.urgency} />
                      <LeadField label="Presupuesto" value={selectedLead.budget} />
                      <LeadField label="Usuarios" value={selectedLead.users_count} />
                      <LeadField label="Briefing/RFP" value={selectedLead.has_rfp ? "Sí" : "No"} />
                      <LeadField label="Plataformas" value={selectedLead.platforms.join(", ")} wide />
                      <LeadField label="Integraciones" value={selectedLead.integrations.join(", ")} wide />
                      <LeadField label="Situación actual" value={selectedLead.current_situation} wide />
                      <LeadField label="Notas" value={selectedLead.message} wide />
                    </div>
                  </>
                ) : (
                  <div className="admin-empty">Selecciona un lead para ver el detalle.</div>
                )}
              </article>
            </section>
          </>
        ) : (
          <section className="admin-email-page">
            <section className="admin-email-tester" aria-label="Pruebas de correo">
              <div>
                <span>SMTP</span>
                <h2>Enviar correo de prueba</h2>
                <p>Valida las plantillas reales con el mismo diseño y servidor SMTP de producción.</p>
              </div>
              <div className="admin-email-controls">
                <Input
                  type="email"
                  value={testEmail}
                  autoComplete="email"
                  placeholder="destino@empresa.com"
                  onChange={(event) => setTestEmail(event.target.value)}
                  onPressEnter={() => void sendTestEmail()}
                />
                <Select
                  value={testTemplate}
                  options={emailTemplateOptions}
                  onChange={(value) => setTestTemplate(value)}
                />
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  loading={testSending}
                  disabled={!testEmail.trim()}
                  onClick={() => void sendTestEmail()}
                >
                  Enviar prueba
                </Button>
              </div>
            </section>
            <div className="admin-email-preview-note">
              <strong>Plantillas disponibles</strong>
              <p>
                Confirmación al cliente y nuevo cliente interesado comparten el mismo diseño visual,
                cabecera de marca y footer operativo.
              </p>
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

function AdminSidebar({
  activeSection,
  metrics,
  collapsed,
  userEmail,
  onNavigate,
  onToggleCollapsed
}: {
  activeSection: AdminSection;
  metrics: { total: number; unread: number; new: number; contacted: number };
  collapsed: boolean;
  userEmail?: string;
  onNavigate: (section: AdminSection) => void;
  onToggleCollapsed: () => void;
}) {
  const items: {
    id: AdminSection;
    label: string;
    description: string;
    icon: ReactNode;
    badge?: number;
  }[] = [
    {
      id: "leads",
      label: "Leads",
      description: "Solicitudes y seguimiento",
      icon: <InboxOutlined />,
      badge: metrics.unread
    },
    {
      id: "emails",
      label: "Emails",
      description: "Pruebas SMTP y plantillas",
      icon: <MailOutlined />
    }
  ];

  return (
    <aside className={`admin-sidebar ${collapsed ? "is-collapsed" : ""}`}>
      <div className="admin-sidebar-brand">
        <span>
          <AppstoreOutlined />
        </span>
        <div className="admin-sidebar-brand-copy">
          <strong>Lion Admin</strong>
          <small>Control panel</small>
        </div>
        <button
          type="button"
          className="admin-sidebar-toggle"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Desplegar sidebar" : "Plegar sidebar"}
          title={collapsed ? "Desplegar sidebar" : "Plegar sidebar"}
          data-tooltip={collapsed ? "Desplegar" : "Plegar"}
        >
          <MenuOutlined />
        </button>
      </div>

      <nav className="admin-sidebar-nav" aria-label="Menú admin">
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            className={activeSection === item.id ? "is-active" : ""}
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            title={item.label}
            data-tooltip={item.label}
          >
            <span className="admin-sidebar-icon">{item.icon}</span>
            <span>
              <strong>{item.label}</strong>
              <small>{item.description}</small>
            </span>
            {item.badge ? <b>{item.badge}</b> : null}
          </button>
        ))}
      </nav>

      <div className="admin-sidebar-status">
        <small>Sesión</small>
        <strong>{userEmail ?? "Admin"}</strong>
        <span>{metrics.total} leads registrados</span>
      </div>
    </aside>
  );
}

function AdminMetric({ icon, label, value }: { icon: ReactNode; label: string; value: number }) {
  return (
    <div className="admin-metric">
      <span>{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  );
}

function LeadField({
  label,
  value,
  wide
}: {
  label: string;
  value?: string | null;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "admin-field is-wide" : "admin-field"}>
      <span>{label}</span>
      <p>{value?.trim() || "No indicado"}</p>
    </div>
  );
}

function statusColor(status: LeadStatus) {
  if (status === "new") return "blue";
  if (status === "reviewing") return "gold";
  if (status === "contacted") return "green";
  return "default";
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
