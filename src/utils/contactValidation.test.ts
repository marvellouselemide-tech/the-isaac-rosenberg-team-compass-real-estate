import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactPayload } from './contactValidation';

test('validateContactPayload rejects empty or malformed fields', () => {
  const empty = validateContactPayload({});
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.phone);
  assert.ok(empty.errors.message);

  const badEmail = validateContactPayload({
    name: 'Alex Morgan',
    email: 'invalid-email',
    phone: '123',
    message: 'Short',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.errors.name, undefined);
  assert.ok(badEmail.errors.email);
  assert.ok(badEmail.errors.phone);
  assert.ok(badEmail.errors.message);
});

test('validateContactPayload accepts well-formed inquiry payload', () => {
  const ok = validateContactPayload({
    name: 'Jordan Mercer',
    email: 'jordan.mercer@example.com',
    phone: '+1 (212) 555-0148',
    message: 'Interested in scheduling a private buyer consultation in Manhattan.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});
