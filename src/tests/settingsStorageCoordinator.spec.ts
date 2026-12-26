import { assert, beforeEach, describe, expect, it, vi } from 'vitest'
import browser from 'webextension-polyfill'

import {
  setupSettingsStorageCoordinator,
  shouldUseSettingsCloudSync,
} from '~/background/settingsStorageCoordinator'
import {
  serializeSettingsStorageWriteMeta,
  SETTINGS_STORAGE_IMPORT_MESSAGE,
  SETTINGS_STORAGE_META_KEY,
  SETTINGS_STORAGE_PATCH_MESSAGE,
} from '~/utils/settingsStorageProtocol'

function requestSettingsWrite(type: string, data: unknown) {
  setupSettingsStorageCoordinator({ cloudSyncAvailable: false })
  const listener = vi.mocked(browser.runtime.onMessage.addListener).mock.calls.at(-1)![0]
  return new Promise((resolve) => listener({ type, data }, {}, resolve))
}

describe('safari settings storage boundary', () => {
  beforeEach(() => {
    vi.mocked(browser.storage.local.get).mockReset()
    vi.mocked(browser.storage.local.set).mockReset()
  })
  it('ignores a stale cloud-sync preference when sync is unavailable', () => {
    expect(shouldUseSettingsCloudSync(true, false)).toBe(false)
    expect(shouldUseSettingsCloudSync('true', false)).toBe(false)
  })

  it('keeps upstream cloud-sync preferences available outside Safari', () => {
    expect(shouldUseSettingsCloudSync(true, true)).toBe(true)
    expect(shouldUseSettingsCloudSync(false, true)).toBe(false)
  })

  it('does not read storage.sync for a stale Safari preference during import', async () => {
    const sync = { get: vi.fn() }
    ;(browser.storage as any).sync = sync
    vi.mocked(browser.storage.local.get).mockResolvedValue({
      settingsCloudSyncEnabled: true,
      settings: '{}',
      [SETTINGS_STORAGE_META_KEY]: {
        cloudSyncInitialized: true,
        epoch: 'epoch',
        deviceId: 'device',
      },
    })
    const response = await requestSettingsWrite(SETTINGS_STORAGE_IMPORT_MESSAGE, {
      settings: { language: 'en' },
    })
    expect(response).toMatchObject({ ok: true, data: { accepted: true } })
    expect(sync.get).not.toHaveBeenCalled()
  })

  it('skips a replayed setting on page exit while saving a pending layout change', async () => {
    vi.mocked(browser.storage.local.get).mockResolvedValue({
      settings: JSON.stringify({ language: 'cmn-CN' }),
      [SETTINGS_STORAGE_META_KEY]: serializeSettingsStorageWriteMeta({
        epoch: 'epoch',
        revision: 2,
        clientOperations: { first: 1, second: 1 },
      }),
    })
    const response = await requestSettingsWrite(SETTINGS_STORAGE_PATCH_MESSAGE, {
      clientId: 'first',
      epoch: 'epoch',
      operations: [
        { operationId: 1, patch: { set: { language: 'en' }, remove: [] } },
        { operationId: 2, patch: { set: { momentsShowPinnedGroups: false }, remove: [] } },
      ],
    })
    expect(response).toMatchObject({ ok: true, data: { accepted: true, revision: 3 } })
    const written = vi.mocked(browser.storage.local.set).mock.calls.at(-1)![0]
    assert(typeof written.settings === 'string')
    expect(JSON.parse(written.settings)).toEqual({
      language: 'cmn-CN',
      momentsShowPinnedGroups: false,
    })
  })
})
