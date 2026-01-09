import { sdk } from './sdk'
import { uiPort, adminUsername } from './utils'
import { storeJson } from './fileModels/store.json'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info('Starting Keycloak!')

  const store = await storeJson.read().const(effects)
  if (!store) {
    throw new Error('Store does not exist')
  }

  const keycloakSub = await sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    sdk.Mounts.of().mountVolume({
      volumeId: 'main',
      subpath: 'data',
      mountpoint: '/opt/keycloak/data',
      readonly: false,
    }),
    'keycloak-sub',
  )

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: keycloakSub,
    exec: {
      command: [
        '/opt/keycloak/bin/kc.sh',
        'start-dev',
        '--http-port=' + uiPort,
      ],
      env: {
        KEYCLOAK_ADMIN: adminUsername,
        KEYCLOAK_ADMIN_PASSWORD: store.adminPassword,
      },
    },
    ready: {
      display: 'Admin Console',
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, uiPort, {
          successMessage: 'Keycloak is ready',
          errorMessage: 'Keycloak is not ready',
        }),
    },
    requires: [],
  })
})
