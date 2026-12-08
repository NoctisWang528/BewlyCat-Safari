import { describe, expect, it } from 'vitest'

import {
  SAFARI_BILIBILI_URL,
  SAFARI_LATEST_RELEASE_API_URL,
  SAFARI_RELEASES_URL,
  SAFARI_TAG,
  SAFARI_VERSION,
} from '~/constants/release'

import { safariRevision, version } from '../../package.json'

describe('safari release metadata', () => {
  it('uses the upstream version plus Safari revision', () => {
    const expectedVersion = `${version}-safari.${safariRevision}`
    expect(SAFARI_VERSION).toBe(expectedVersion)
    expect(SAFARI_TAG).toBe(`v${expectedVersion}`)
  })

  it('checks and links to Safari releases instead of upstream browser packages', () => {
    expect(SAFARI_RELEASES_URL).toBe('https://github.com/NoctisWang528/BewlyCat-Safari/releases')
    expect(SAFARI_LATEST_RELEASE_API_URL).toBe(
      'https://api.github.com/repos/NoctisWang528/BewlyCat-Safari/releases/latest',
    )
    expect(SAFARI_BILIBILI_URL).toBe('https://space.bilibili.com/34234421')
  })
})
