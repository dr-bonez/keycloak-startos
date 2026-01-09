import { VersionInfo } from '@start9labs/start-sdk'

export const v_26_0_0_0_b0 = VersionInfo.of({
  version: '26.0.0:0-beta.0',
  releaseNotes: 'Initial release for StartOS',
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
  },
})
