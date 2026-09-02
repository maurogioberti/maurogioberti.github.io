declare const TOKEN_BRAND: unique symbol;

/**
 * A dependency identifier that carries the type it resolves to.
 *
 * At runtime it is the plain string it always was, so registrations, error
 * messages and existing test doubles keep working unchanged. The brand exists
 * only for the compiler: `container.resolve(token)` infers the dependency's
 * type from the token, and a token of the wrong type is rejected at the call
 * site instead of surfacing later as an `undefined` method.
 */
export type Token<T> = string & { readonly [TOKEN_BRAND]?: T };

export function token<T>(key: string): Token<T> {
  return key as Token<T>;
}
