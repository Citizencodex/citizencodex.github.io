// Public client configuration for Citizen Codex (https://citizencodex.github.io/)
// Supabase URL and publishable key are public values.
// Build remains in "preview" (local-only) mode until site/supabase/schema.sql passes
// security review and is applied to Supabase. To go live, change mode to "live".
(function () {
  var SITE_URL = "https://citizencodex.github.io/";
  var config = {
    mode: "live",
    // Email magic-link sign-in. Keep false until custom SMTP (Resend) is set up in Supabase; then set true.
    emailAuth: false,
    siteUrl: SITE_URL,
    supabaseUrl: "https://umkpeexkgwwnpteifyxp.supabase.co",
    supabasePublishableKey: "sb_publishable_YtLZr6UnBVdkDVf2fB4HuA_yFJPxA7J",
    authRedirectTo: SITE_URL
  };
  // In live mode, always use the exact canonical root URL (never window.location.pathname,
  // which can resolve to /index.html). Keep localhost/file fallback for preview only.
  if (config.mode !== "live") {
    try {
      if (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin !== "null") {
        config.authRedirectTo = window.location.origin + window.location.pathname;
      }
    } catch (e) {}
  }
  window.SC_CONFIG = Object.freeze(config);
})();
