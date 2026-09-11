/**
 * Visit context for the Ask Mauro analytics feed, sent as ONE request header.
 *
 * The widget runs on maurogioberti.com and calls ai.maurogioberti.com
 * cross-origin, so the backend's `am_vid` visitor cookie never reaches it: every
 * widget question used to arrive as a brand-new visitor with no session, no
 * conversation and no landing page. This mirrors the standalone app's client
 * context (same header, same fields) plus a visitor id kept in this site's own
 * localStorage — the same kind of value as the cookie: 32 random hex
 * characters, minted here and derived from nothing.
 *
 * Nothing identifying leaves the browser: only the referring ORIGIN (never the
 * path or query of the page the visitor came from), this site's landing path,
 * the five UTM parameters, and random ids.
 */

export const CONTEXT_HEADER = 'X-Ask-Context';

const VISIT_STORAGE_KEY = 'ask-mauro-widget-visit';
const VISITOR_STORAGE_KEY = 'ask-mauro-widget-visitor';

/** Mirrors the backend per-value cap, so nothing is silently truncated there. */
export const MAX_VALUE_LENGTH = 128;

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

type UtmKey = (typeof UTM_KEYS)[number];

/** What is captured once per visit and replayed on every question of it. */
export interface VisitContext extends Partial<Record<UtmKey, string>> {
  session_id: string;
  referrer?: string;
  landing_path?: string;
}

/** The minimum a location needs to expose for capture (eases testing). */
export interface CaptureLocation {
  search: string;
  pathname: string;
  origin: string;
}

const HEX_ID = /^[0-9a-f]{32}$/;

/** 32 lowercase hex characters — exactly the backend visitor-cookie shape. */
export function randomId(): string {
  const source = globalThis.crypto;

  if (typeof source?.randomUUID === 'function') {
    return source.randomUUID().replace(/-/g, '');
  }

  if (typeof source?.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    source.getRandomValues(bytes);
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  let id = '';

  while (id.length < 32) {
    id += Math.floor(Math.random() * 16).toString(16);
  }

  return id;
}

function capped(value: string | null | undefined): string | undefined {
  const trimmed = (value ?? '').trim().slice(0, MAX_VALUE_LENGTH).trim();
  return trimmed === '' ? undefined : trimmed;
}

/** Reduce a referrer to its origin; same-origin and unparseable mean nothing. */
export function externalReferrerOrigin(referrer: string, origin: string): string | undefined {
  if (!referrer) {
    return undefined;
  }

  try {
    const { origin: referrerOrigin } = new URL(referrer);
    return referrerOrigin === origin ? undefined : referrerOrigin;
  } catch {
    return undefined;
  }
}

/** Capture one visit's attribution. Pure: everything it reads is an argument. */
export function captureVisitContext(location: CaptureLocation, referrer: string): VisitContext {
  const params = new URLSearchParams(location.search);
  const context: VisitContext = { session_id: randomId() };

  for (const key of UTM_KEYS) {
    const value = capped(params.get(key));

    if (value !== undefined) {
      context[key] = value;
    }
  }

  const origin = capped(externalReferrerOrigin(referrer, location.origin));

  if (origin !== undefined) {
    context.referrer = origin;
  }

  const landingPath = capped(location.pathname);

  if (landingPath !== undefined) {
    context.landing_path = landingPath;
  }

  return context;
}

function isVisitContext(value: unknown): value is VisitContext {
  return (
    typeof value === 'object' && value !== null && typeof (value as VisitContext).session_id === 'string'
  );
}

/** Kept in memory only when storage is unavailable (private mode, blocked site data). */
let inMemoryVisit: VisitContext | null = null;
let inMemoryVisitor: string | null = null;

function visitContext(): VisitContext | null {
  if (typeof window === 'undefined') {
    return null; // static prerender: no visit exists
  }

  try {
    const stored = window.sessionStorage.getItem(VISIT_STORAGE_KEY);

    if (stored !== null) {
      const parsed: unknown = JSON.parse(stored);

      if (isVisitContext(parsed)) {
        return parsed;
      }
    }

    const captured = captureVisitContext(window.location, document.referrer);
    window.sessionStorage.setItem(VISIT_STORAGE_KEY, JSON.stringify(captured));
    return captured;
  } catch {
    inMemoryVisit ??= captureVisitContext(window.location, document.referrer);
    return inMemoryVisit;
  }
}

function visitorId(): string {
  try {
    const stored = window.localStorage.getItem(VISITOR_STORAGE_KEY);

    if (stored !== null && HEX_ID.test(stored)) {
      return stored;
    }

    const minted = randomId();
    window.localStorage.setItem(VISITOR_STORAGE_KEY, minted);
    return minted;
  } catch {
    inMemoryVisitor ??= randomId();
    return inMemoryVisitor;
  }
}

let conversationId: string | null = null;
let conversationTurn = 0;

/** The current conversation id, minted on first use. */
export function currentConversationId(): string {
  conversationId ??= randomId();
  return conversationId;
}

/** Start a new conversation: a new id, and the turn count starts over. */
export function rotateConversation(): void {
  conversationId = randomId();
  conversationTurn = 0;
}

/**
 * Header values must be ISO-8859-1: `fetch` throws on anything else, which
 * would turn an emoji in a UTM value into a failed question. Escaping to
 * `\uXXXX` keeps the JSON identical once parsed.
 */
function asciiJson(value: unknown): string {
  return JSON.stringify(value).replace(
    /[-￿]/g,
    (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`
  );
}

/**
 * The context header for one question — which also advances the conversation
 * turn. Never throws: analytics may not break a question.
 */
export function askContextHeader(): Record<string, string> {
  try {
    const visit = visitContext();

    if (visit === null) {
      return {};
    }

    conversationTurn += 1;

    return {
      [CONTEXT_HEADER]: asciiJson({
        ...visit,
        conversation_id: currentConversationId(),
        conversation_turn: conversationTurn,
        visitor_id: visitorId(),
      }),
    };
  } catch {
    return {};
  }
}

/** Forget module state. Tests only: a real page never needs it. */
export function resetAskContextForTests(): void {
  inMemoryVisit = null;
  inMemoryVisitor = null;
  conversationId = null;
  conversationTurn = 0;
}
