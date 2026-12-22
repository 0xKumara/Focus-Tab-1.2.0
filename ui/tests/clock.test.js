import test from 'node:test'
import assert from 'node:assert/strict'
import { clockParts, handAngles } from '../src/lib/clock.js'

const at = (hour, min = 0, sec = 0) => new Date(2026, 11, 20, hour, min, sec)

test('12 hour midnight and noon', () => {
  assert.equal(clockParts(at(0), {hour12:true}).label, '12:00 AM')
  assert.equal(clockParts(at(12), {hour12:true}).label, '12:00 PM')
})
test('24 hour rollover and leading zeroes', () => {
  assert.equal(clockParts(at(23,59,59), {seconds:true}).label, '23:59:59')
  assert.equal(clockParts(at(0,1,2), {seconds:true}).label, '00:01:02')
})
test('seconds and period are independent', () => {
  assert.equal(clockParts(at(13,3,8), {hour12:true,seconds:true}).label, '01:03:08 PM')
  assert.equal(clockParts(at(13,3,8), {}).label, '13:03')
})
test('analog hands reflect fractional hours and minutes', () => {
  assert.deepEqual(handAngles(at(3,30,0), false), {hour:105,minute:180,second:0})
  assert.deepEqual(handAngles(at(12,0,30), true), {hour:0.25,minute:3,second:180})
})
