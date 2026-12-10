/**
 * `Team.native_name` must be `string | null`, checked at COMPILE time.
 *
 * WHY THIS TEST EXISTS, and it is not hypothetical. Our generator does not
 * understand the OpenAPI 3.1 tuple form `type: [string, 'null']` and silently
 * emits `unknown` for it. `unknown` is strictly WORSE for a consumer than the
 * non-null type it replaces: it compiles, it ships, and every use site has to
 * cast. A sibling lane shipped `nationality?: unknown` that way, and the
 * degraded siblings are visible right next to this field in the generated
 * `Team` type today, where `short_name`, `league` and `logo_url` are all
 * `unknown` because the contract spells them with the tuple form.
 *
 * `nullable: true` is what yields `string | null`, so that is what the
 * contract uses for this field. A string grep over the generated file would
 * also catch a regression, but it would pass on a file that no longer
 * type-checks, and the thing we actually care about is what a consumer's
 * compiler sees.
 *
 * DO NOT "fix" a failure here by widening the assertion. A failure means the
 * contract drifted to the tuple form, and the fix belongs in the contract,
 * followed by regenerating this module from it.
 */
// Imported from the GENERATED module, not the hand-written index, because the
// generated projection is the artifact that degrades.
import type { Team } from '../src/generated/schemas.js';

declare const team: Team;

// Fails to compile if `native_name` degrades to `unknown`: `unknown` is not
// assignable to `string | null`.
const _nativeNameIsNullableString: string | null = team.native_name;

// Fails to compile if the field becomes optional. The route always emits the
// key, null included, so `undefined` is not one of its values and a consumer
// should not have to narrow for it.
const _nativeNameIsNotOptional: string | null = team.native_name as
  | Team['native_name']
  | (string | null);

// The canonical stays a plain required string. If this ever breaks, the change
// stopped being additive.
const _nameIsStillPlainString: string = team.name;

void _nativeNameIsNullableString;
void _nativeNameIsNotOptional;
void _nameIsStillPlainString;
