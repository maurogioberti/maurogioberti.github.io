import { beforeEach, describe, expect, jest, test } from '@jest/globals';

import {
  CONTEXT_HEADER,
  MAX_VALUE_LENGTH,
  askContextHeader,
  captureVisitContext,
  currentConversationId,
  externalReferrerOrigin,
  randomId,
  resetAskContextForTests,
  rotateConversation,
} from './askMauroContext';

const HEX_32 = /^[0-9a-f]{32}$/;
const BACKEND_HEADER_CAP = 2_048;
const PORTFOLIO_ORIGIN = 'https://www.maurogioberti.com';

function header(): Record<string, unknown> {
  const value = askContextHeader()[CONTEXT_HEADER];
  expect(typeof value).toBe('string');
  return JSON.parse(value) as Record<string, unknown>;
}

beforeEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
  resetAskContextForTests();
  window.history.replaceState({}, '', '/');
});

describe('randomId', () => {
  test('should mint 32 lowercase hex characters, the backend visitor-id shape', () => {
    expect(randomId()).toMatch(HEX_32);
    expect(randomId()).not.toBe(randomId());
  });
});

describe('externalReferrerOrigin', () => {
  test('should keep only the origin of a foreign referrer', () => {
    expect(externalReferrerOrigin('https://lnkd.in/abc?trk=123', PORTFOLIO_ORIGIN)).toBe('https://lnkd.in');
  });

  test('should drop same-origin, empty and unparseable referrers', () => {
    expect(externalReferrerOrigin(`${PORTFOLIO_ORIGIN}/about`, PORTFOLIO_ORIGIN)).toBeUndefined();
    expect(externalReferrerOrigin('', PORTFOLIO_ORIGIN)).toBeUndefined();
    expect(externalReferrerOrigin('not a url', PORTFOLIO_ORIGIN)).toBeUndefined();
  });
});

describe('captureVisitContext', () => {
  test('should capture every UTM parameter and nothing else from the query', () => {
    const context = captureVisitContext(
      {
        origin: PORTFOLIO_ORIGIN,
        pathname: '/talks',
        search:
          '?utm_source=linkedin&utm_medium=paid_social&utm_campaign=launch&utm_content=carousel' +
          '&utm_term=rag&token=secret',
      },
      'https://www.linkedin.com/feed/?trk=private'
    );

    expect(context).toMatchObject({
      utm_source: 'linkedin',
      utm_medium: 'paid_social',
      utm_campaign: 'launch',
      utm_content: 'carousel',
      utm_term: 'rag',
      referrer: 'https://www.linkedin.com',
      landing_path: '/talks',
    });
    expect(JSON.stringify(context)).not.toContain('secret');
    expect(JSON.stringify(context)).not.toContain('private');
  });

  test('should cap every value at the backend limit', () => {
    const long = 'x'.repeat(MAX_VALUE_LENGTH * 2);
    const context = captureVisitContext(
      { origin: PORTFOLIO_ORIGIN, pathname: '/', search: `?utm_campaign=${long}` },
      ''
    );

    expect(context.utm_campaign).toHaveLength(MAX_VALUE_LENGTH);
  });
});

describe('askContextHeader', () => {
  test('should carry the visit, a persistent visitor id and the conversation', () => {
    window.history.replaceState({}, '', '/talks?utm_source=linkedin');

    const first = header();
    const second = header();

    expect(second.session_id).toBe(first.session_id);
    expect(first.visitor_id).toMatch(HEX_32);
    expect(second.visitor_id).toBe(first.visitor_id);
    expect(window.localStorage.getItem('ask-mauro-widget-visitor')).toBe(first.visitor_id);
    expect(first.conversation_id).toBe(currentConversationId());
    expect([first.conversation_turn, second.conversation_turn]).toEqual([1, 2]);
    expect(first.landing_path).toBe('/talks');
    expect(first.utm_source).toBe('linkedin');
  });

  test('should keep one visitor across visits of the same browser', () => {
    const first = header();

    window.sessionStorage.clear();
    resetAskContextForTests();
    const next = header();

    expect(next.visitor_id).toBe(first.visitor_id);
    expect(next.session_id).not.toBe(first.session_id);
  });

  test('should start a new conversation with a new id and a fresh turn count', () => {
    const first = header();

    rotateConversation();
    const next = header();

    expect(next.conversation_id).not.toBe(first.conversation_id);
    expect(next.conversation_turn).toBe(1);
  });

  test('should stay ISO-8859-1 safe for any campaign value', () => {
    window.history.replaceState({}, '', '/?utm_campaign=caf%C3%A9-%F0%9F%9A%80');

    const raw = askContextHeader()[CONTEXT_HEADER];

    expect(raw.split('').every((character) => character.charCodeAt(0) < 128)).toBe(true);
    expect((JSON.parse(raw) as { utm_campaign: string }).utm_campaign).toBe('café-🚀');
  });

  test('should keep working when site storage is blocked', () => {
    const blocked = jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('storage blocked');
    });

    try {
      const first = header();
      const second = header();

      expect(first.visitor_id).toMatch(HEX_32);
      expect(second.visitor_id).toBe(first.visitor_id);
      expect(second.session_id).toBe(first.session_id);
    } finally {
      blocked.mockRestore();
    }
  });

  test('should never exceed the backend header cap', () => {
    const long = 'x'.repeat(MAX_VALUE_LENGTH * 3);
    const query = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
      .map((key) => `${key}=${long}`)
      .join('&');
    window.history.replaceState({}, '', `/?${query}`);

    expect(askContextHeader()[CONTEXT_HEADER].length).toBeLessThanOrEqual(BACKEND_HEADER_CAP);
  });
});
