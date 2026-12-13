/**
 * The drawings the identity stack hands to Cognito managed login. Cognito
 * validates each SVG and refuses the whole branding when an element carries
 * `role` or `aria-label`; the stack then fails, and so does its rollback when
 * the update moved other resources. These cases keep those attributes out of
 * every drawing that reaches the managed login.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { REPOSITORY_ROOT } from '../commands/lib/repository.js';

const MANAGED_LOGIN_DRAWINGS = [
  'memorysmithapp-infra/branding/lockup-light.svg',
  'memorysmithapp-infra/branding/lockup-dark.svg',
  'memorysmithapp-frontend/public/favicon.svg',
];

describe('the drawings of the managed login', () => {
  it.each(MANAGED_LOGIN_DRAWINGS)('%s carries no attribute Cognito refuses', (path) => {
    const svg = readFileSync(join(REPOSITORY_ROOT, path), 'utf8');
    expect(svg).not.toMatch(/\srole=/);
    expect(svg).not.toMatch(/\saria-[a-z]+=/);
  });
});
