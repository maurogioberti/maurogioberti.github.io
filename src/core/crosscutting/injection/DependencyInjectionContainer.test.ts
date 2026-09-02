import { faker } from '@faker-js/faker';
import { beforeEach, describe, expect, jest, test } from '@jest/globals';

import { DependencyInjectionContainer } from './DependencyInjectionContainer';
import { token } from './Token';

interface Counter {
  id: number;
}

describe('DependencyInjectionContainer', () => {
  let container: DependencyInjectionContainer;

  beforeEach(() => {
    container = new DependencyInjectionContainer();
  });

  test('registers and resolves a dependency, typed by its token', () => {
    const VALUE = token<{ value: number }>(faker.string.uuid());
    const value = faker.number.int();

    container.register(VALUE, () => ({ value }));

    // No generic argument: the type comes from the token.
    expect(container.resolve(VALUE).value).toBe(value);
  });

  test('returns the same instance on every resolve', () => {
    const COUNTER = token<Counter>(faker.string.uuid());
    let created = 0;

    container.register(COUNTER, () => ({ id: ++created }));

    expect(container.resolve(COUNTER)).toBe(container.resolve(COUNTER));
    expect(created).toBe(1);
  });

  test('throws, naming the key, when nothing is registered for a token', () => {
    const key = faker.string.uuid();

    expect(() => container.resolve(token<unknown>(key))).toThrow(`No factory found for key: ${key}`);
  });

  test('keeps different tokens apart', () => {
    const FIRST = token<string>(faker.string.uuid());
    const SECOND = token<string>(faker.string.uuid());
    const firstValue = faker.word.sample();
    const secondValue = faker.word.sample();

    container.register(FIRST, () => firstValue);
    container.register(SECOND, () => secondValue);

    expect(container.resolve(FIRST)).toBe(firstValue);
    expect(container.resolve(SECOND)).toBe(secondValue);
  });

  test('hands the factory a resolver so dependencies compose without a global', () => {
    const LEAF = token<number>(faker.string.uuid());
    const ROOT = token<{ leaf: number }>(faker.string.uuid());
    const leaf = faker.number.int();

    container.register(LEAF, () => leaf);
    container.register(ROOT, (resolver) => ({ leaf: resolver.resolve(LEAF) }));

    expect(container.resolve(ROOT)).toEqual({ leaf });
  });

  test('reports whether a token is known', () => {
    const KNOWN = token<number>(faker.string.uuid());
    const UNKNOWN = token<number>(faker.string.uuid());

    container.register(KNOWN, () => 1);

    expect(container.has(KNOWN)).toBe(true);
    expect(container.has(UNKNOWN)).toBe(false);
  });

  test('runs configure at most once, with the container', () => {
    const setup = jest.fn<(target: DependencyInjectionContainer) => void>();

    container.configure(setup);
    container.configure(setup);

    expect(setup).toHaveBeenCalledTimes(1);
    expect(setup).toHaveBeenCalledWith(container);
  });

  test('override replaces what a token resolves to until clear()', () => {
    const GREETER = token<{ greet: () => string }>(faker.string.uuid());

    container.register(GREETER, () => ({ greet: () => 'real' }));
    container.override(GREETER, { greet: () => 'fake' });

    expect(container.resolve(GREETER).greet()).toBe('fake');

    container.clear();

    expect(container.resolve(GREETER).greet()).toBe('real');
  });

  test('clear drops resolved instances so the factory runs again', () => {
    const COUNTER = token<Counter>(faker.string.uuid());
    let created = 0;

    container.register(COUNTER, () => ({ id: ++created }));

    const first = container.resolve(COUNTER);
    container.clear();
    const second = container.resolve(COUNTER);

    expect(first.id).toBe(1);
    expect(second.id).toBe(2);
    expect(first).not.toBe(second);
  });
});