import { describe, it, expect } from '@effect/vitest'

import { formatBytes } from '../src'

describe('formatBytes', () => {
  it('should format a number of bytes with decimal units', () => {
    expect(formatBytes(1000)).toBe('1 kB')
  })

  it('should format a bigint of bytes', () => {
    expect(formatBytes(1000000n)).toBe('1 MB')
  })

  it('should format zero bytes', () => {
    expect(formatBytes(0)).toBe('0 B')
  })

  it('should round to two decimal places', () => {
    expect(formatBytes(123456)).toBe('123.46 kB')
  })
})
