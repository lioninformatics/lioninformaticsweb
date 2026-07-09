import { NextResponse } from "next/server";
import {
  bearerTokenFromRequest,
  getSupabaseRestHeaders,
  getSupabaseUrl,
  verifySupabaseAccessToken
} from "@/lib/supabase-rest";

export const runtime = "nodejs";

const allowedStatuses = new Set(["new", "reviewing", "contacted", "closed"]);

export async function GET(request: Request) {
  const auth = await authorize(request);
  if (!auth.ok) return auth.response;

  const supabaseUrl = getSupabaseUrl();
  const headers = getSupabaseRestHeaders();
  const leadsTable = process.env.SUPABASE_LEADS_TABLE ?? "project_leads";

  if (!supabaseUrl || !headers) {
    return NextResponse.json({ ok: false, error: "Supabase is not configured" }, { status: 503 });
  }

  const url = new URL(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/${leadsTable}`);
  url.searchParams.set("select", "*");
  url.searchParams.set("order", "created_at.desc");
  url.searchParams.set("limit", "200");

  const response = await fetch(url, {
    headers,
    cache: "no-store"
  });

  if (!response.ok) {
    return NextResponse.json(
      { ok: false, error: "Could not load leads", details: await response.text() },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, leads: await response.json() });
}

export async function PATCH(request: Request) {
  const auth = await authorize(request);
  if (!auth.ok) return auth.response;

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    status?: string;
    read?: boolean;
  } | null;

  if (!body?.id || !/^[0-9a-f-]{36}$/i.test(body.id)) {
    return NextResponse.json({ ok: false, error: "Invalid lead id" }, { status: 400 });
  }

  if (body.status && !allowedStatuses.has(body.status)) {
    return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 400 });
  }

  const supabaseUrl = getSupabaseUrl();
  const headers = getSupabaseRestHeaders("return=representation");
  const leadsTable = process.env.SUPABASE_LEADS_TABLE ?? "project_leads";

  if (!supabaseUrl || !headers) {
    return NextResponse.json({ ok: false, error: "Supabase is not configured" }, { status: 503 });
  }

  const patch: Record<string, string | null> = {
    updated_at: new Date().toISOString()
  };
  if (body.status) patch.status = body.status;
  if (typeof body.read === "boolean") {
    patch.read_at = body.read ? new Date().toISOString() : null;
  }

  const url = new URL(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/${leadsTable}`);
  url.searchParams.set("id", `eq.${body.id}`);

  const response = await fetch(url, {
    method: "PATCH",
    headers,
    body: JSON.stringify(patch)
  });

  if (!response.ok) {
    return NextResponse.json(
      { ok: false, error: "Could not update lead", details: await response.text() },
      { status: 502 }
    );
  }

  const rows = (await response.json().catch(() => [])) as unknown[];
  return NextResponse.json({ ok: true, lead: rows[0] ?? null });
}

async function authorize(request: Request) {
  const token = bearerTokenFromRequest(request);

  if (!token) {
    return {
      ok: false as const,
      response: NextResponse.json({ ok: false, error: "Missing bearer token" }, { status: 401 })
    };
  }

  const auth = await verifySupabaseAccessToken(token);
  if (!auth.ok) {
    return {
      ok: false as const,
      response: NextResponse.json({ ok: false, error: auth.error }, { status: 401 })
    };
  }

  return { ok: true as const, user: auth.user };
}
