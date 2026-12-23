import test from 'node:test'
import assert from 'node:assert/strict'
import eagerType from './eager-type.js'
import discover from '../types/discover.js'

test('Discover', () => {
  assert.ok(discover.test('6011039964691945'), 'normal')
  assert.ok(discover.test('6441111111111117'), '64')
  assert.ok(discover.test('6501111111111117'), '65')
  assert.ok(discover.test('6011123412345676'), 'all of 6011')
  assert.ok(discover.test('6011000012345678905'), '19 digit')
  assert.ok(!discover.test('60110000123456789050'), '20 digit')
  eagerType(discover, [
    '6011',
    '60111',
    '644',
    '65'
  ])
})
