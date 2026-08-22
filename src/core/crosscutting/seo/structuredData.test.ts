import { Post } from '@/core/domain/model/Post';
import { PRESENTATION_TYPE, Presentation } from '@/core/domain/model/Presentation';
import { Profile } from '@/core/domain/model/Profile';
import { describe, expect, it } from '@jest/globals';

import { buildArticleStructuredData, buildEventStructuredData, buildPerson } from './structuredData';

function createProfile(location = { city: '', country: '', description: '' }) {
  return new Profile(
    'Mauro',
    'Gioberti',
    new Date('1992-05-16'),
    'Tech Lead',
    ['AI Architect', 'Mentor'],
    'Short description',
    'Long description',
    'Concise description',
    {
      website: 'https://maurogioberti.com',
      linkedin: 'https://linkedin.com/in/maurogioberti',
      github: 'https://github.com/maurogioberti',
    },
    undefined,
    undefined,
    undefined,
    location
  );
}

describe('structured data builders', () => {
  it('does not invent an address when profile location is empty', () => {
    expect(buildPerson(createProfile())).not.toHaveProperty('address');
  });

  it('uses a verified profile location when provided', () => {
    expect(buildPerson(createProfile({ city: 'Barcelona', country: 'Spain', description: '' }))).toHaveProperty(
      'address',
      expect.objectContaining({ addressLocality: 'Barcelona', addressCountry: 'Spain' })
    );
  });

  it('builds article identity around the leaf canonical and stable person id', () => {
    const post = new Post(
      '1',
      'Architecture & AI',
      'A practical article.',
      '<p>Content</p>',
      ['architecture', 'ai'],
      '/assets/article.png',
      new Date('2026-01-02T10:00:00Z')
    );
    const graph = buildArticleStructuredData(post, createProfile())['@graph'] as StructuredData[];
    const article = graph[0];

    expect(article.url).toBe('https://maurogioberti.com/pages/blog/architecture-ai');
    expect(article.author).toEqual({ '@id': 'https://maurogioberti.com/#person' });
  });

  it('models an online presentation as a verified virtual event without offers', () => {
    const presentation = new Presentation(
      '1',
      'RAG Systems',
      'rag-systems',
      'Dev Event',
      'dev-event',
      PRESENTATION_TYPE.ONLINE,
      'A practical talk.<br>With evidence.',
      'Online',
      'English',
      new Date('2027-01-02T10:00:00Z'),
      '/assets/talk.png',
      'Dev Event 2027',
      'Online',
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      'https://example.com/register'
    );
    const graph = buildEventStructuredData(presentation, createProfile())?.['@graph'] as StructuredData[];
    const event = graph[0];

    expect(event.location).toEqual({
      '@type': 'VirtualLocation',
      url: 'https://example.com/register',
    });
    expect(event).not.toHaveProperty('offers');
    expect(event.description).toBe('A practical talk. With evidence.');
  });
});

type StructuredData = Record<string, unknown>;
