import { describe, expect, it } from 'vitest'

import { getTwilightDownloadUrl } from '~/components/download/download-urls'
import { getReleasesWithChecksums } from '~/components/download/release-data'
import { releaseNotes } from '~/release-notes'

describe('getReleasesWithChecksums', () => {
  it('returns correct structure with checksums', () => {
    const checksums = {
      'zen.macos-universal.dmg': 'macsum',
      'zen.installer.exe': 'winsum',
      'zen.installer-arm64.exe': 'winarmsum',
      'zen.linux-x86_64.tar.xz': 'linux86sum',
      'zen.linux-aarch64.tar.xz': 'linaarchsum',
    }
    const releases = getReleasesWithChecksums('en')(checksums)
    expect(releases.macos.universal.checksum).toBe('macsum')
    expect(releases.windows.x86_64.checksum).toBe('winsum')
    expect(releases.windows.arm64.checksum).toBe('winarmsum')
    expect(releases.linux.x86_64.tarball.checksum).toBe('linux86sum')
    expect(releases.linux.aarch64.tarball.checksum).toBe('linaarchsum')
    expect(releases.macos.universal.link).toBe(
      `https://downloads.zen-browser.app/release/${releaseNotes[0].version}/zen.macos-universal.dmg`
    )
    expect(releases.linux.flathub.all.label).toBe('Flathub')
    expect(releases.linux.flathub.all.link).toBe('https://flathub.org/apps/app.zen_browser.zen')
  })
})

describe('getTwilightDownloadUrl', () => {
  it('maps stable download links to the twilight GitHub release', () => {
    expect(
      getTwilightDownloadUrl('https://downloads.zen-browser.app/release/1.28b/zen.installer.exe')
    ).toBe('https://github.com/zen-browser/desktop/releases/download/twilight-1/zen.installer.exe')
  })

  it('ignores non-stable links', () => {
    expect(getTwilightDownloadUrl('https://flathub.org/apps/app.zen_browser.zen')).toBeNull()
  })
})
