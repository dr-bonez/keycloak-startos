import { sdk } from '../sdk'
import { storeJson } from '../fileModels/store.json'
import { adminUsername } from '../utils'

export const getAdminCredentials = sdk.Action.withoutInput(
  'get-admin-credentials',

  async ({ effects }) => ({
    name: 'Get Admin Credentials',
    description: 'View the admin username and password for the Keycloak admin console',
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  async ({ effects }) => {
    const store = await storeJson.read().const(effects)
    if (!store) {
      throw new Error('Store does not exist')
    }

    return {
      version: '1' as const,
      title: 'Admin Credentials',
      message: 'Use these credentials to log into the Keycloak admin console.',
      result: {
        type: 'group',
        value: [
          {
            type: 'single',
            name: 'Username',
            description: null,
            value: adminUsername,
            masked: false,
            copyable: true,
            qr: false,
          },
          {
            type: 'single',
            name: 'Password',
            description: null,
            value: store.adminPassword,
            masked: true,
            copyable: true,
            qr: false,
          },
        ],
      },
    }
  },
)
