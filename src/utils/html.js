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
    if (/^\/(?:\/|\\|\s)/.test(trimmed) || trimmed.includes("\\")) return null;
    return trimmed;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const protocol = parsed.protocol.toLowerCase();
  const allowedProtocols = new Set(["http:", "https:", "mailto:", "tel:"]);
  if (!allowedProtocols.has(protocol)) return null;
  if (parsed.username || parsed.password) return null;

  if (protocol === "http:" || protocol === "https:") {
    if (!/^https?:\/\//i.test(trimmed) || trimmed.includes("\\")) return null;
  }

  return parsed.href;
}

/**
 * Allows only absolute HTTPS URLs without embedded credentials.
 */
export function safeHttpsHref(url) {
  const checked = safeHref(url);
  if (!checked) return null;
  try {
    return new URL(checked).protocol === "https:" ? checked : null;
  } catch {
    return null;
  }
}

/**
 * Allows only clean root-relative local asset paths (no traversal, query, hash, whitespace, or backslash).
 */
export function safeAssetPath(url) {
  if (typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith("/")) return null;
  if (trimmed.includes("?") || trimmed.includes("#") || trimmed.includes("\\") || /\s/.test(trimmed)) {
    return null;
  }
  const checked = safeHref(trimmed);
  if (!checked || checked === "/") return null;
  const segments = checked.slice(1).split("/");
  for (const seg of segments) {
    if (!seg) return null;
    let decoded;
    try {
      decoded = decodeURIComponent(seg);
    } catch {
      return null;
    }
    if (
      !decoded ||
      decoded === "." ||
      decoded === ".." ||
      decoded.startsWith("..") ||
      decoded.includes("/") ||
      decoded.includes("\\") ||
      /[\u0000-\u001F\u007F]/.test(decoded)
    ) {
      return null;
    }
  }
  return checked;
}

/**
 * Allows only a safe root-relative local asset path or absolute HTTPS URL for CV downloads.
 */
export function safeCvHref(url) {
  return safeAssetPath(url) || safeHttpsHref(url);
}

/**
 * Pads a non-negative integer to at least two digits ("01", "09", "10").
 */
export function padTwo(num) {
  const n = Math.max(0, Math.floor(Number(num) || 0));
  return String(n).padStart(2, "0");
}
