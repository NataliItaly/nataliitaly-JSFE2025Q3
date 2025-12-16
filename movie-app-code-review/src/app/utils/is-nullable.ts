// File naming convention:
// Currently the file is named `is-nullable.ts`.
// Using kebab-case is allowed, but camelCase is also common in TS projects.
// Also, the file contains `isNotNullable`, so the name does not fully reflect contents.
//
// Suggestion:
// Rename the file to something more general like `nullableUtils.ts`
// or `nullGuards.ts` to match project conventions and reflect all exported functions.

// Utility review:
// `isNotNullable` is a useful type guard and works well with array filtering.
// However, `isNullable` duplicates the same logic and seems less useful.
//
// Suggestion:
// Consider keeping only one helper to reduce duplication
// and simplify the utility API.

// Dead code:
// `isNullable` is not used anywhere in the application.
//
// Suggestion:
// Consider removing this helper to keep the codebase clean
// or adding a usage if it is expected to be part of the public API.
export function isNullable(value: unknown): value is null | undefined {
  return value == null;
}

export function isNotNullable<T>(value: T): value is NonNullable<T> {
  return value != null;
}
