// ==========================================================
// ALCHEConnect — Smart Regular Expression Search & Text Utils
// Author: Member 2 (Activity Data & Smart Search Lead)
// ==========================================================

const REGEX_META_CHARS = /[.*+?^${}()|[\]\\]/g;

/**
 * Escapes special RegExp metacharacters so queries like "C++", "(AI)",
 * "UI/UX", or "why?" never throw a SyntaxError when compiled.
 */
function escapeRegExp(str) {
  return String(str ?? "").replace(REGEX_META_CHARS, "\\$&");
}

/**
 * Collapses repeated spaces, tabs, and line breaks into a single neat space
 * and trims leading/trailing whitespace.
 */
function normaliseWhitespace(str) {
  return String(str ?? "").replace(/\s+/g, " ").trim();
}

/**
 * Splits a cleaned query into unique, non-empty escaped search tokens.
 * Example: "  C++   (AI)  " -> ["C\\+\\+", "\\(AI\\)"]
 */
function getEscapedTokens(rawQuery) {
  const cleaned = normaliseWhitespace(rawQuery);
  if (!cleaned) return [];

  const seen = new Set();
  const tokens = [];

  cleaned.split(" ").forEach((word) => {
    const lower = word.toLowerCase();
    if (!seen.has(lower)) {
      seen.add(lower);
      tokens.push(escapeRegExp(word));
    }
  });

  return tokens;
}

/**
 * Builds a single searchable text string from all useful fields of an activity.
 */
function getActivitySearchCorpus(activity) {
  if (!activity || typeof activity !== "object") return "";

  const tagsText = Array.isArray(activity.tags) ? activity.tags.join(" ") : "";
  return normaliseWhitespace([
    activity.title,
    activity.category,
    activity.vibe,
    activity.description,
    activity.schedule,
    activity.venue,
    activity.perks,
    tagsText
  ].join(" "));
}

/**
 * Case-insensitive, multi-word, crash-safe search check.
 * Every word in the query must match somewhere in the activity's fields.
 */
function matchesActivityQuery(activity, rawQuery) {
  const tokens = getEscapedTokens(rawQuery);
  if (tokens.length === 0) return true;

  const corpus = getActivitySearchCorpus(activity);
  if (!corpus) return false;

  return tokens.every((escapedToken) => {
    const tokenRegex = new RegExp(escapedToken, "i");
    return tokenRegex.test(corpus);
  });
}

/**
 * Safely renders normalised text into `container`, highlighting every matching
 * query token with <mark> DOM nodes (zero raw HTML string injection).
 */
function appendHighlightedText(container, text, rawQuery) {
  if (!container) return;

  const cleanText = normaliseWhitespace(text);
  const tokens = getEscapedTokens(rawQuery);

  container.textContent = "";

  if (tokens.length === 0) {
    container.appendChild(document.createTextNode(cleanText));
    return;
  }

  // Sort longer tokens first so overlapping terms highlight cleanly
  const orderedTokens = [...tokens].sort((a, b) => b.length - a.length);
  const splitRegex = new RegExp(`(${orderedTokens.join("|")})`, "gi");
  const testRegex = new RegExp(`^(?:${orderedTokens.join("|")})$`, "i");

  cleanText.split(splitRegex).forEach((segment) => {
    if (!segment) return;

    if (testRegex.test(segment)) {
      const mark = document.createElement("mark");
      mark.textContent = segment;
      container.appendChild(mark);
    } else {
      container.appendChild(document.createTextNode(segment));
    }
  });
}

/**
 * Optional relevance helper for app.js: ranks activities so title & tag
 * matches appear above body-only matches when searching.
 */
function rankActivitiesByQuery(activities, rawQuery) {
  const tokens = getEscapedTokens(rawQuery);
  const matching = activities.filter((act) => matchesActivityQuery(act, rawQuery));

  if (tokens.length === 0) return matching;

  const combinedRegex = new RegExp(tokens.join("|"), "gi");

  return matching.sort((a, b) => {
    const score = (item) => {
      const titleHits = (normaliseWhitespace(item.title).match(combinedRegex) || []).length * 3;
      const tagHits = ((item.tags || []).join(" ").match(combinedRegex) || []).length * 2;
      const bodyHits = (normaliseWhitespace(item.description).match(combinedRegex) || []).length;
      return titleHits + tagHits + bodyHits;
    };
    return score(b) - score(a);
  });
}