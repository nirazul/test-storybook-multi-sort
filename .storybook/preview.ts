import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/nextjs'

export default definePreview({
  parameters: {
    options: {
      storySort: (a, b) => {
        // @ts-expect-error Not very important to have type safety here.
        const result = globalThis['storybook-multilevel-sort:storySort'](a, b)
        console.log(a.id, result, b.id)

        return result
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
  addons: [addonDocs(), addonA11y()],
})
