// Citizen Codex — Supabase Edge Function: verify-rsi-handle
// Self-contained single-file Deno/TypeScript Edge Function (deploy via CLI or Dashboard editor).
//
// Security properties:
// - Caller identity comes ONLY from the verified Supabase JWT (auth.getUser(token)).
//   Any user_id / userId supplied in the request body is rejected with 400.
// - Strict Origin allowlist: https://citizencodex.github.io only by default.
//   Localhost / 127.0.0.1 origins are allowed ONLY when env ALLOW_LOCAL_ORIGINS=true.
//   Disallowed Origin headers are rejected with 403.
// - RSI handle format (/^[A-Za-z0-9_-]{3,60}$/) is validated BEFORE any outbound fetch.
// - Bio codes are 40-bit CSPRNG (CODEX-XXXXXXXX), SHA-256 hashed at rest, expire in 30 min,
//   and are atomically marked single-use upon verification.
// - Per-user rate limits (table-backed): max 5 starts/hour, max 10 checks/hour.
// - Cloudflare / bot-block / non-citizen HTML detection returns 503 and NEVER verifies.
// - One RSI handle per account, unique case-insensitively. Moving a handle to a second account
//   happens ONLY after a fresh successful bio code check for that second account.

export const RSI_HANDLE_RE = /^[A-Za-z0-9_-]{3,60}$/;
export const RSI_AVATAR_RE = /^https:\/\/(cdn\.)?robertsspaceindustries\.com\//;
export const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const CODE_TTL_MS = 30 * 60 * 1000; // 30 minutes
export const MAX_STARTS_PER_HOUR = 5;
export const MAX_CHECKS_PER_HOUR = 10;
export const FETCH_TIMEOUT_MS = 8000;
export const MAX_HTML_BYTES = 512 * 1024;
export const PROD_ORIGIN = "https://citizencodex.github.io";

export interface ParsedRsiProfile {
  isCitizenPage: boolean;
  handle: string | null;
  bio: string;
  orgName: string | null;
  orgSid: string | null;
  avatarUrl: string | null;
}

export function validateRsiHandle(raw: unknown): { ok: true; handle: string } | { ok: false; error: string } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Enter your RSI handle (3–60 characters: letters, numbers, _ or -)." };
  }
  const handle = raw.trim();
  if (!RSI_HANDLE_RE.test(handle)) {
    return { ok: false, error: "Invalid RSI handle. Use 3–60 letters, numbers, underscores, or hyphens." };
  }
  return { ok: true, handle };
}

export function isOriginAllowed(origin: string | null, allowLocalOrigins: boolean): boolean {
  if (!origin) return true; // non-browser / same-origin / server-to-server requests without Origin header
  if (origin === PROD_ORIGIN) return true;
  if (allowLocalOrigins && /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/.test(origin)) {
    return true;
  }
  return false;
}

export function corsHeaders(origin: string | null, allowLocalOrigins: boolean): Record<string, string> {
  const allowedOrigin = origin && isOriginAllowed(origin, allowLocalOrigins) ? origin : PROD_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };
}

export function generateVerifyCode(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let out = "CODEX-";
  for (let i = 0; i < bytes.length; i++) {
    out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return out;
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_m, n) => {
      const cp = Number(n);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    })
    .replace(/&#x([0-9a-f]+);/gi, (_m, h) => {
      const cp = parseInt(h, 16);
      return Number.isFinite(cp) && cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "";
    });
}

export function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function isCloudflareOrBlockedResponse(
  status: number,
  headers: { get(name: string): string | null } | Record<string, string | undefined>,
  body: string
): boolean {
  if (status === 403 || status === 429 || status === 503) return true;
  const getHdr = (k: string): string => {
    if (typeof (headers as { get?: unknown }).get === "function") {
      return ((headers as { get(n: string): string | null }).get(k) || "").toLowerCase();
    }
    const rec = headers as Record<string, string | undefined>;
    for (const [hk, hv] of Object.entries(rec)) {
      if (hk.toLowerCase() === k.toLowerCase()) return String(hv || "").toLowerCase();
    }
    return "";
  };
  if (getHdr("cf-mitigated")) return true;
  const lower = body.toLowerCase();
  if (
    lower.includes("just a moment...") ||
    lower.includes("<title>just a moment") ||
    lower.includes("cf-browser-verification") ||
    lower.includes("/cdn-cgi/challenge-platform") ||
    lower.includes("attention required! | cloudflare") ||
    lower.includes("verify you are human") ||
    lower.includes("checking if the site connection is secure")
  ) {
    return true;
  }
  return false;
}

export function parseRsiCitizenHtml(html: string): ParsedRsiProfile {
  const hasCitizenMarkers =
    /class="[^"]*profile\s+left-col[^"]*"/i.test(html) ||
    /<span[^>]*class="[^"]*label[^"]*"[^>]*>\s*Handle name\s*<\/span>/i.test(html);

  if (!hasCitizenMarkers) {
    return { isCitizenPage: false, handle: null, bio: "", orgName: null, orgSid: null, avatarUrl: null };
  }

  // Canonical handle
  let handle: string | null = null;
  const handleMatch = html.match(
    /<span[^>]*class="[^"]*label[^"]*"[^>]*>\s*Handle name\s*<\/span>\s*<strong[^>]*class="[^"]*value[^"]*"[^>]*>([\s\S]*?)<\/strong>/i
  );
  if (handleMatch) {
    const h = stripHtml(handleMatch[1]);
    if (RSI_HANDLE_RE.test(h)) handle = h;
  }

  // Bio text
  let bio = "";
  const bioMatch = html.match(
    /<div[^>]*class="[^"]*entry\s+bio[^"]*"[^>]*>[\s\S]*?<div[^>]*class="[^"]*value[^"]*"[^>]*>([\s\S]*?)<\/div>/i
  );
  if (bioMatch) {
    bio = stripHtml(bioMatch[1]);
  }

  // Avatar URL from profile left-col thumb
  let avatarUrl: string | null = null;
  const profileBlock = html.match(/<div[^>]*class="[^"]*profile\s+left-col[^"]*"[^>]*>([\s\S]{0,2500})/i);
  if (profileBlock) {
    const imgMatch = profileBlock[1].match(/<div[^>]*class="[^"]*thumb[^"]*"[^>]*>[\s\S]*?<img[^>]*src="([^"]+)"/i);
    if (imgMatch) {
      let rawSrc = decodeHtmlEntities(imgMatch[1]).trim();
      if (rawSrc.startsWith("/")) {
        rawSrc = "https://robertsspaceindustries.com" + rawSrc;
      }
      if (rawSrc.length <= 300 && RSI_AVATAR_RE.test(rawSrc)) {
        avatarUrl = rawSrc;
      }
    }
  }

  // Main organization — parse ONLY when visibility-V (visible), never redacted (visibility-R) or empty
  let orgName: string | null = null;
  let orgSid: string | null = null;
  const orgBlock = html.match(/<div[^>]*class="[^"]*main-org[^"]*visibility-V[^"]*"[^>]*>([\s\S]{0,3000})/i);
  if (orgBlock && !/class="[^"]*empty[^"]*"/i.test(orgBlock[1])) {
    const nameMatch = orgBlock[1].match(/<a[^>]*href="\/orgs\/([A-Za-z0-9_-]{1,20})"[^>]*class="[^"]*value[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
    if (nameMatch) {
      const sidFromHref = nameMatch[1].trim();
      const parsedName = stripHtml(nameMatch[2]).slice(0, 120);
      if (parsedName) orgName = parsedName;
      if (/^[A-Za-z0-9_-]{1,20}$/.test(sidFromHref)) orgSid = sidFromHref;
    }
    const sidMatch = orgBlock[1].match(
      /Spectrum Identification \(SID\)<\/span>\s*<strong[^>]*class="[^"]*value[^"]*"[^>]*>([\s\S]*?)<\/strong>/i
    );
    if (sidMatch) {
      const s = stripHtml(sidMatch[1]);
      if (/^[A-Za-z0-9_-]{1,20}$/.test(s)) orgSid = s;
    }
  }

  return { isCitizenPage: true, handle, bio, orgName, orgSid, avatarUrl };
}

export async function bioMatchesCodeHash(bio: string, expectedHashHex: string): Promise<boolean> {
  if (!bio || !/^[0-9a-f]{64}$/.test(expectedHashHex)) return false;
  const re = /(?:^|[^A-Za-z0-9_-])(CODEX-[A-Z0-9]{8})(?=$|[^A-Za-z0-9_-])/gi;
  const seen = new Set<string>();
  let match: RegExpExecArray | null;
  let checked = 0;
  while ((match = re.exec(bio)) !== null && checked < 20) {
    const norm = match[1].toUpperCase();
    if (seen.has(norm)) continue;
    seen.add(norm);
    checked++;
    const h = await sha256Hex(norm);
    if (timingSafeEqualHex(h, expectedHashHex)) return true;
  }
  return false;
}

async function fetchRsiCitizenPage(handle: string): Promise<{ status: number; headers: Headers; body: string }> {
  let url = `https://robertsspaceindustries.com/citizens/${encodeURIComponent(handle)}`;
  for (let hop = 0; hop < 3; hop++) {
    const res = await fetch(url, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        "User-Agent": "CitizenCodex-RSI-Verify/1.0 (+https://citizencodex.github.io)",
        "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.8",
      },
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) return { status: res.status, headers: res.headers, body: "" };
      const nextUrl = new URL(loc, url);
      if (nextUrl.protocol !== "https:" || nextUrl.hostname !== "robertsspaceindustries.com") {
        return { status: 502, headers: res.headers, body: "" };
      }
      url = nextUrl.toString();
      continue;
    }
    const reader = res.body?.getReader();
    if (!reader) return { status: res.status, headers: res.headers, body: "" };
    const chunks: Uint8Array[] = [];
    let total = 0;
    while (total < MAX_HTML_BYTES) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      const take = Math.min(value.byteLength, MAX_HTML_BYTES - total);
      chunks.push(take === value.byteLength ? value : value.subarray(0, take));
      total += take;
    }
    try { await reader.cancel(); } catch { /* ignore */ }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const c of chunks) { merged.set(c, offset); offset += c.byteLength; }
    const body = new TextDecoder("utf-8", { fatal: false }).decode(merged);
    return { status: res.status, headers: res.headers, body };
  }
  return { status: 502, headers: new Headers(), body: "" };
}

export async function handleRequest(
  req: Request,
  deps: {
    allowLocalOrigins: boolean;
    getUserFromToken: (jwt: string) => Promise<{ id: string } | null>;
    db: {
      checkAndRecordRateLimit: (userId: string, action: "start" | "check" | "unlink", limit: number, windowSeconds: number) => Promise<boolean>;
      recordEvent: (userId: string, action: "start" | "check" | "unlink") => Promise<void>;
      expireUnusedChallenges: (userId: string) => Promise<void>;
      insertChallenge: (userId: string, handle: string, codeHash: string, expiresAtIso: string) => Promise<void>;
      getLatestActiveChallenge: (userId: string) => Promise<{ id: string; rsi_handle: string; code_hash: string; expires_at: string } | null>;
      consumeChallengeAtomically: (challengeId: string) => Promise<boolean>;
      setVerifiedProfileAtomic: (userId: string, data: { handle: string; orgName: string | null; orgSid: string | null; avatarUrl: string | null; verifiedAt: string }) => Promise<void>;
      clearVerifiedProfile: (userId: string) => Promise<void>;
    };
    fetchCitizen?: (handle: string) => Promise<{ status: number; headers: Headers | Record<string, string | undefined>; body: string }>;
  }
): Promise<Response> {
  const origin = req.headers.get("origin");
  if (!isOriginAllowed(origin, deps.allowLocalOrigins)) {
    return new Response(JSON.stringify({ ok: false, error: "Origin not allowed." }), {
      status: 403,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  const headers = corsHeaders(origin, deps.allowLocalOrigins);
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, error: "Method not allowed." }), { status: 405, headers });
  }

  // Extract & verify caller JWT
  const authHeader = req.headers.get("authorization") || "";
  const m = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!m || !m[1].trim()) {
    return new Response(JSON.stringify({ ok: false, error: "Authentication required." }), { status: 401, headers });
  }
  const user = await deps.getUserFromToken(m[1].trim());
  if (!user || !user.id) {
    return new Response(JSON.stringify({ ok: false, error: "Invalid or expired session. Please sign in again." }), { status: 401, headers });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return new Response(JSON.stringify({ ok: false, error: "Invalid request body." }), { status: 400, headers });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON body." }), { status: 400, headers });
  }

  // Reject any attempt to supply user_id / userId in body
  if ("user_id" in body || "userId" in body) {
    return new Response(JSON.stringify({ ok: false, error: "Do not pass user_id in the request body." }), { status: 400, headers });
  }

  const action = typeof body.action === "string" ? body.action.trim() : "";

  if (action === "start") {
    const v = validateRsiHandle(body.handle);
    if (!v.ok) {
      return new Response(JSON.stringify({ ok: false, error: v.error }), { status: 400, headers });
    }
    const allowed = await deps.db.checkAndRecordRateLimit(user.id, "start", MAX_STARTS_PER_HOUR, 3600);
    if (!allowed) {
      return new Response(JSON.stringify({ ok: false, error: "Rate limit reached (5 verification codes per hour). Please wait and try again." }), { status: 429, headers });
    }
    const code = generateVerifyCode();
    const codeHash = await sha256Hex(code);
    const expiresAt = new Date(Date.now() + CODE_TTL_MS).toISOString();
    await deps.db.expireUnusedChallenges(user.id);
    await deps.db.insertChallenge(user.id, v.handle, codeHash, expiresAt);
    return new Response(JSON.stringify({
      ok: true,
      handle: v.handle,
      code,
      expiresAt,
      profileUrl: `https://robertsspaceindustries.com/citizens/${encodeURIComponent(v.handle)}`,
      editUrl: "https://robertsspaceindustries.com/account/profile",
    }), { status: 200, headers });
  }

  if (action === "check") {
    const allowed = await deps.db.checkAndRecordRateLimit(user.id, "check", MAX_CHECKS_PER_HOUR, 3600);
    if (!allowed) {
      return new Response(JSON.stringify({ ok: false, error: "Rate limit reached (10 verification checks per hour). Please wait and try again." }), { status: 429, headers });
    }

    const challenge = await deps.db.getLatestActiveChallenge(user.id);
    if (!challenge) {
      return new Response(JSON.stringify({ ok: false, error: "No active verification code found or your code has expired. Generate a new code and try again." }), { status: 400, headers });
    }

    // Validate handle format BEFORE any outbound fetch
    const hv = validateRsiHandle(challenge.rsi_handle);
    if (!hv.ok) {
      return new Response(JSON.stringify({ ok: false, error: hv.error }), { status: 400, headers });
    }

    let fetched: { status: number; headers: Headers | Record<string, string | undefined>; body: string };
    try {
      fetched = await (deps.fetchCitizen || fetchRsiCitizenPage)(hv.handle);
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "Could not reach RSI right now (request timed out). Try again in a moment." }), { status: 504, headers });
    }

    if (fetched.status === 404) {
      return new Response(JSON.stringify({ ok: false, notFound: true, error: "RSI citizen profile not found. Check your handle spelling and try again." }), { status: 404, headers });
    }
    if (isCloudflareOrBlockedResponse(fetched.status, fetched.headers, fetched.body)) {
      return new Response(JSON.stringify({ ok: false, blocked: true, error: "RSI is blocking automated checks right now, try again in a few minutes." }), { status: 503, headers });
    }
    if (fetched.status < 200 || fetched.status >= 300) {
      return new Response(JSON.stringify({ ok: false, error: `Could not read RSI profile (HTTP ${fetched.status}). Try again in a moment.` }), { status: 502, headers });
    }

    const parsed = parseRsiCitizenHtml(fetched.body);
    if (!parsed.isCitizenPage) {
      return new Response(JSON.stringify({ ok: false, blocked: true, error: "RSI is blocking automated checks right now, try again in a few minutes." }), { status: 503, headers });
    }

    const matched = await bioMatchesCodeHash(parsed.bio, challenge.code_hash);
    if (!matched) {
      return new Response(JSON.stringify({
        ok: false,
        verified: false,
        error: "Verification code not found in your RSI bio. Make sure you pasted the code into your public RSI bio, saved your profile, and try again.",
      }), { status: 200, headers });
    }

    // Consume challenge atomically (strictly single-use & unexpired)
    const consumed = await deps.db.consumeChallengeAtomically(challenge.id);
    if (!consumed) {
      return new Response(JSON.stringify({ ok: false, error: "This verification code was already used or expired. Generate a new code." }), { status: 409, headers });
    }

    const canonicalHandle = parsed.handle || hv.handle;
    const verifiedAt = new Date().toISOString();

    // Handle takeover rule: atomically clear any exact case-insensitive prior holder and assign to this user
    await deps.db.setVerifiedProfileAtomic(user.id, {
      handle: canonicalHandle,
      orgName: parsed.orgName,
      orgSid: parsed.orgSid,
      avatarUrl: parsed.avatarUrl,
      verifiedAt,
    });

    return new Response(JSON.stringify({
      ok: true,
      verified: true,
      rsi: {
        handle: canonicalHandle,
        orgName: parsed.orgName,
        orgSid: parsed.orgSid,
        avatarUrl: parsed.avatarUrl,
        verifiedAt,
      },
    }), { status: 200, headers });
  }

  if (action === "unlink") {
    await deps.db.recordEvent(user.id, "unlink");
    await deps.db.expireUnusedChallenges(user.id);
    await deps.db.clearVerifiedProfile(user.id);
    return new Response(JSON.stringify({ ok: true, unlinked: true }), { status: 200, headers });
  }

  return new Response(JSON.stringify({ ok: false, error: "Unknown action. Expected start, check, or unlink." }), { status: 400, headers });
}

// Deno Edge Function entrypoint (guarded with import.meta.main so tests can import helpers cleanly)
declare const Deno: {
  env: { get(k: string): string | undefined };
  serve: (handler: (req: Request) => Promise<Response>) => void;
} | undefined;

if (typeof Deno !== "undefined" && typeof Deno.serve === "function" && (import.meta as { main?: boolean }).main) {
  const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2.49.4");

  Deno.serve(async (req: Request) => {
    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    const allowLocalOrigins = Deno.env.get("ALLOW_LOCAL_ORIGINS") === "true";
    const origin = req.headers.get("origin");
    const safeHeaders = isOriginAllowed(origin, allowLocalOrigins)
      ? corsHeaders(origin, allowLocalOrigins)
      : { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };

    if (!supabaseUrl || !serviceKey) {
      return new Response(JSON.stringify({ ok: false, error: "Server configuration error." }), {
        status: 500,
        headers: safeHeaders,
      });
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    try {
      return await handleRequest(req, {
        allowLocalOrigins,
        async getUserFromToken(jwt: string) {
          const { data, error } = await admin.auth.getUser(jwt);
          if (error || !data?.user?.id) return null;
          return { id: data.user.id };
        },
        db: {
          async checkAndRecordRateLimit(userId: string, action: "start" | "check" | "unlink", limit: number, windowSeconds: number) {
            const { data, error } = await admin.rpc("service_check_rsi_rate_limit", {
              p_user_id: userId,
              p_action: action,
              p_limit: limit,
              p_window_seconds: windowSeconds,
            });
            if (error) throw new Error(error.message);
            return data === true;
          },
          async recordEvent(userId: string, action: "start" | "check" | "unlink") {
            const { error } = await admin
              .from("rsi_verification_events")
              .insert({ user_id: userId, action });
            if (error) throw new Error(error.message);
          },
          async expireUnusedChallenges(userId: string) {
            const { error } = await admin
              .from("rsi_verification_challenges")
              .update({ used_at: new Date().toISOString() })
              .eq("user_id", userId)
              .is("used_at", null);
            if (error) throw new Error(error.message);
          },
          async insertChallenge(userId: string, handle: string, codeHash: string, expiresAtIso: string) {
            const { error } = await admin
              .from("rsi_verification_challenges")
              .insert({ user_id: userId, rsi_handle: handle, code_hash: codeHash, expires_at: expiresAtIso });
            if (error) throw new Error(error.message);
          },
          async getLatestActiveChallenge(userId: string) {
            const { data, error } = await admin
              .from("rsi_verification_challenges")
              .select("id, rsi_handle, code_hash, expires_at")
              .eq("user_id", userId)
              .is("used_at", null)
              .gt("expires_at", new Date().toISOString())
              .order("created_at", { ascending: false })
              .limit(1)
              .maybeSingle();
            if (error) throw new Error(error.message);
            return data || null;
          },
          async consumeChallengeAtomically(challengeId: string) {
            const { data, error } = await admin
              .from("rsi_verification_challenges")
              .update({ used_at: new Date().toISOString() })
              .eq("id", challengeId)
              .is("used_at", null)
              .gt("expires_at", new Date().toISOString())
              .select("id");
            if (error) throw new Error(error.message);
            return Array.isArray(data) && data.length === 1;
          },
          async setVerifiedProfileAtomic(userId: string, d) {
            const { error } = await admin.rpc("service_set_rsi_profile", {
              p_user_id: userId,
              p_handle: d.handle,
              p_org_name: d.orgName,
              p_org_sid: d.orgSid,
              p_avatar_url: d.avatarUrl,
              p_verified_at: d.verifiedAt,
            });
            if (error) throw new Error(error.message);
          },
          async clearVerifiedProfile(userId: string) {
            const { error } = await admin
              .from("profiles")
              .update({
                rsi_handle: null,
                rsi_org_name: null,
                rsi_org_sid: null,
                rsi_avatar_url: null,
                rsi_verified_at: null,
                updated_at: new Date().toISOString(),
              })
              .eq("id", userId);
            if (error) throw new Error(error.message);
          },
        },
      });
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "Internal server error. Please try again." }), {
        status: 500,
        headers: safeHeaders,
      });
    }
  });
}
