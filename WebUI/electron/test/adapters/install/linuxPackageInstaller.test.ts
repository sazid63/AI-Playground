import { describe, expect, it } from 'vitest'
import { qualifyAptPackageName } from '../../../adapters/install/linuxPackageInstaller'

describe('qualifyAptPackageName', () => {
  it('qualifies unqualified packages with the native architecture', () => {
    expect(qualifyAptPackageName('libgomp1', 'amd64')).toBe('libgomp1:amd64')
  })

  it('preserves an explicitly qualified package', () => {
    expect(qualifyAptPackageName('libgomp1:i386', 'amd64')).toBe('libgomp1:i386')
  })

  it('trims whitespace around the architecture', () => {
    expect(qualifyAptPackageName('libnuma1', ' amd64\n')).toBe('libnuma1:amd64')
  })

  it('refuses an empty architecture', () => {
    expect(() => qualifyAptPackageName('libgomp1', '  ')).toThrow(
      'dpkg did not report a native architecture',
    )
  })
})
