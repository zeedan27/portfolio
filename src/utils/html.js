const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

/**
 * Escapes untrusted text for safe interpolation into HTML text or attribute contexts.
 */
export function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

/**
 * Allows only safe absolute web/contact URLs, single-slash relative paths, and local anchors.
 * Blocks javascript:, data:, vbscript:, file:, and protocol-relative (//) URLs.
 */
export function safeHref(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return null;

  if (trimmed.startsWith("#")) return trimmed;
  if (trimmed.startsWith("/")) {
    return trimmed.startsWith("//") || trimmed.startsWith("/\\") ? null : trimmed;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const allowedProtocols = new Set(["http:", "https:", "mailto:", "tel:"]);
  return allowedProtocols.has(parsed.protocol.toLowerCase()) ? trimmed : null;
}

/**
 * Pads a non-negative integer to at least two digits ("01", "09", "10").
 */
export function padTwo(num) {
  const n = Math.max(0, Math.floor(Number(num) || 0));
  return String(n).padStart(2, "0");
}
