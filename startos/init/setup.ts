import { utils } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { sdk } from '../sdk'

export const setup = sdk.setupOnInit(async (effects) => {
  const store = await storeJson.read().const(effects)

  if (!store?.adminPassword) {
    const adminPassword = utils.getDefaultString({
      charset: 'A-Z,a-z,0-9',
      len: 22,
    })

    await storeJson.write(
      effects,
      { adminPassword },
      { allowWriteAfterConst: true },
    )
  }
})
