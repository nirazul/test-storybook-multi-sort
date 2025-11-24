import type { StorybookConfig } from '@storybook/nextjs'
import { configureSort } from 'storybook-multilevel-sort'

configureSort({
  storyOrder: {
    c: null,
    b: null,
    a: null,
    x: null,
    y: null,
    z: null,
  },
})

const config: StorybookConfig = {
  'stories': [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  'addons': [
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
  ],
  'framework': {
    'name': '@storybook/nextjs',
    'options': {},
  },
  'staticDirs': [
    '../public',
  ],
}
export default config
