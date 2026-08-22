import { describe, expect, it } from '@jest/globals';

import { absoluteUrl, pageEntityId, ROUTES } from './site';

describe('SEO site helpers', () => {
  it('builds stable main and detail routes', () => {
    expect(ROUTES.home).toBe('/');
    expect(ROUTES.blogPost('clean-architecture')).toBe('/pages/blog/clean-architecture');
    expect(ROUTES.talk('rag-systems', 'devbcn')).toBe('/pages/talks/rag-systems/devbcn');
    expect(ROUTES.talktree('rag-systems', 'devbcn')).toBe('/standalone/talktree/rag-systems/devbcn');
  });

  it('converts local paths to canonical absolute URLs and preserves external URLs', () => {
    expect(absoluteUrl('/pages/blog')).toBe('https://maurogioberti.com/pages/blog');
    expect(absoluteUrl('assets/image.png')).toBe('https://maurogioberti.com/assets/image.png');
    expect(absoluteUrl('https://example.com/resource')).toBe('https://example.com/resource');
  });

  it('creates stable per-page entity identifiers', () => {
    expect(pageEntityId('/pages/resume')).toBe('https://maurogioberti.com/pages/resume#webpage');
    expect(pageEntityId('/pages/blog/post', 'article')).toBe(
      'https://maurogioberti.com/pages/blog/post#article'
    );
  });
});
