import { describe, expect, test } from '@jest/globals';

import { Message } from '@/core/domain/model/Message';
import { Profile } from '@/core/domain/model/Profile';
import { Recommendation } from '@/core/domain/model/Recommendation';
import { Timeline } from '@/core/domain/model/Timeline';
import messageData from '@/data/message.json';
import profileData from '@/data/profile.json';
import recommendationsData from '@/data/recommendations.json';
import timelineData from '@/data/timeline.json';

import { Automapper, MappingError, toDate, type MappableModel } from './Automapper';

type AnyModel = MappableModel<Record<string, unknown>>;

const MODELS = [Message, Profile, Recommendation, Timeline] as unknown as readonly AnyModel[];
const SAMPLE_DATE = '2024-01-01';

describe('Automapper', () => {
  test('maps the real profile data by name and turns birthDate into a Date', () => {
    const profile = Automapper.map(profileData, Profile);

    expect(profile.fullname).toBe(`${profileData.name} ${profileData.lastName}`);
    expect(profile.email).toBe(profileData.email);
    expect(profile.socials).toEqual(profileData.socials);
    expect(profile.skills).toEqual(profileData.skills);
    expect(profile.birthDate).toBeInstanceOf(Date);
    expect(profile.birthDate.toISOString().slice(0, 10)).toBe(profileData.birthDate);
    // `age` used to throw in production because the JSON string never became a Date.
    expect(profile.age).toBeGreaterThan(0);
  });

  test('is independent of the key order in the data', () => {
    const reversed = Object.fromEntries(Object.entries(profileData).reverse());

    expect(Automapper.map(reversed, Profile)).toStrictEqual(Automapper.map(profileData, Profile));
  });

  test('applies the constructor defaults when an optional field is absent', () => {
    const { additionalPositions, skills, email, ...withoutOptionals } = profileData;

    const profile = Automapper.map(withoutOptionals, Profile);

    expect(additionalPositions.length).toBeGreaterThan(0);
    expect(skills.length).toBeGreaterThan(0);
    expect(email).toBeDefined();
    expect(profile.additionalPositions).toEqual([]);
    expect(profile.skills).toEqual([]);
    expect(profile.email).toBeUndefined();
  });

  test('fails loudly with the model name and every missing required field', () => {
    const map = () => Automapper.map({ name: profileData.name }, Profile);

    expect(map).toThrow(MappingError);
    expect(map).toThrow(/Profile/);
    expect(map).toThrow(/lastName/);
    expect(map).toThrow(/birthDate/);
    expect(map).not.toThrow(/skills/);
  });

  test('maps every data file shipped under src/data', () => {
    const message = Automapper.map(messageData, Message);
    const recommendations = recommendationsData.map((item) => Automapper.map(item, Recommendation));
    const timeline = timelineData.map((item) => Automapper.map(item, Timeline));

    expect(message.content).toBe(messageData.content);
    expect(recommendations).toHaveLength(recommendationsData.length);
    expect(recommendations[0].date).toBeInstanceOf(Date);
    expect(recommendations[0].text).toBe(recommendationsData[0].text);
    expect(timeline).toHaveLength(timelineData.length);
    expect(timeline[0].company).toBe(timelineData[0].company);
    expect(timeline[0].tags).toEqual(timelineData[0].tags);
  });

  test('accepts an already-built model as data, which is how repository test doubles work', () => {
    const built = new Recommendation('n', 'p', 'r', new Date(SAMPLE_DATE), 'pic', 'profile', 'rec', null, 'text');

    expect(Automapper.map(built, Recommendation)).toStrictEqual(built);
  });

  for (const Model of MODELS) {
    test(`${Model.name}.FIELDS follows the constructor parameter order`, () => {
      const data: Record<string, unknown> = {};

      for (const spec of Model.FIELDS) {
        const { key, transform } = typeof spec === 'string' ? { key: spec, transform: undefined } : spec;
        data[key] = transform ? SAMPLE_DATE : `<${key}>`;
      }

      const instance = Automapper.map(data, Model);

      for (const spec of Model.FIELDS) {
        const { key, transform } = typeof spec === 'string' ? { key: spec, transform: undefined } : spec;
        expect(instance[key]).toEqual(transform ? transform(SAMPLE_DATE) : `<${key}>`);
      }
    });
  }
});

describe('toDate', () => {
  test('passes a Date through untouched', () => {
    const date = new Date(SAMPLE_DATE);

    expect(toDate(date)).toBe(date);
  });

  test('parses an ISO date string', () => {
    expect(toDate(SAMPLE_DATE).toISOString().slice(0, 10)).toBe(SAMPLE_DATE);
  });

  test('rejects a value that is not a date', () => {
    expect(() => toDate('not a date')).toThrow(TypeError);
  });
});
