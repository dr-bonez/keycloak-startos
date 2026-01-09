import { setupManifest } from '@start9labs/start-sdk'

export const manifest = setupManifest({
  id: 'keycloak',
  title: 'Keycloak',
  license: 'Apache-2.0',
  wrapperRepo: 'https://github.com/Start9Labs/keycloak-startos',
  upstreamRepo: 'https://github.com/keycloak/keycloak',
  supportSite: 'https://www.keycloak.org/documentation',
  marketingSite: 'https://www.keycloak.org/',
  donationUrl: null,
  docsUrl: 'https://www.keycloak.org/guides',
  description: {
    short: 'Open source identity and access management',
    long: 'Keycloak is an open source identity and access management solution. It provides single sign-on (SSO), identity brokering, user federation, and social login capabilities for your applications.',
  },
  volumes: ['main'],
  images: {
    main: {
      source: {
        dockerTag: 'quay.io/keycloak/keycloak:26.0',
      },
    },
  },
  alerts: {
    install:
      'After installation, run the "Get Admin Credentials" action to retrieve your admin username and password.',
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
