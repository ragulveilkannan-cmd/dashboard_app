import type { Meta } from '@storybook/react';

/**
 * # Storybook Addons & Features Guide
 * 
 * Comprehensive guide for using Storybook addons and advanced features.
 * 
 * ## Installed Addons
 * 
 * ### Core Addons
 * 1. **@storybook/addon-essentials** - Essential addons bundle
 * 2. **@storybook/addon-a11y** - Accessibility testing
 * 3. **@storybook/addon-interactions** - Interaction testing
 * 4. **@storybook/addon-links** - Link between stories
 * 5. **@storybook/addon-vitest** - Vitest integration
 * 
 * ---
 * 
 * ## 1. Controls Addon
 * 
 * Interactive prop controls in the docs.
 * 
 * ### Basic Usage
 * ```typescript
 * argTypes: {
 *   color: {
 *     control: { type: 'color' },
 *     description: 'Primary color',
 *   },
 *   size: {
 *     control: { type: 'select' },
 *     options: ['small', 'medium', 'large'],
 *   },
 *   disabled: {
 *     control: { type: 'boolean' },
 *   },
 * }
 * ```
 * 
 * ### Control Types
 * - `boolean` - Checkbox
 * - `number` - Number input with range
 * - `text` - Text input
 * - `color` - Color picker
 * - `date` - Date picker
 * - `select` - Dropdown
 * - `radio` - Radio buttons
 * - `object` - JSON editor
 * - `array` - Array editor
 * 
 * ### Advanced Configuration
 * ```typescript
 * argTypes: {
 *   count: {
 *     control: {
 *       type: 'range',
 *       min: 0,
 *       max: 100,
 *       step: 5,
 *     },
 *   },
 * }
 * ```
 * 
 * ---
 * 
 * ## 2. Actions Addon
 * 
 * Log component events and callbacks.
 * 
 * ### Automatic Actions
 * ```typescript
 * parameters: {
 *   actions: { argTypesRegex: '^on.*' },
 * }
 * ```
 * 
 * ### Manual Actions
 * ```typescript
 * import { action } from '@storybook/addon-actions';
 * 
 * args: {
 *   onClick: action('button-click'),
 *   onSubmit: action('form-submit'),
 * }
 * ```
 * 
 * ### Using with fn()
 * ```typescript
 * import { fn } from '@storybook/test';
 * 
 * args: {
 *   onClick: fn(),
 * }
 * ```
 * 
 * ---
 * 
 * ## 3. Docs Addon
 * 
 * Auto-generate documentation.
 * 
 * ### Component Metadata
 * ```typescript
 * parameters: {
 *   docs: {
 *     description: {
 *       component: 'Main component description',
 *     },
 *     source: {
 *       type: 'code',
 *     },
 *   },
 * }
 * ```
 * 
 * ### Story Description
 * ```typescript
 * parameters: {
 *   docs: {
 *     description: {
 *       story: 'This story demonstrates...',
 *     },
 *   },
 * }
 * ```
 * 
 * ### Custom Docs Page
 * ```typescript
 * import { Description, Stories } from '@storybook/blocks';
 * 
 * parameters: {
 *   docs: {
 *     page: () => (
 *       <>
 *         <Description />
 *         <Stories />
 *       </>
 *     ),
 *   },
 * }
 * ```
 * 
 * ---
 * 
 * ## 4. Viewport Addon
 * 
 * Test responsive designs.
 * 
 * ### Default Viewports
 * - mobile1: 320x568
 * - mobile2: 360x640
 * - tablet: 768x1024
 * - desktop: 1920x1080
 * 
 * ### Story Configuration
 * ```typescript
 * parameters: {
 *   viewport: {
 *     defaultViewport: 'tablet',
 *   },
 * }
 * ```
 * 
 * ### Custom Viewports
 * ```typescript
 * // .storybook/preview.ts
 * export const parameters = {
 *   viewport: {
 *     viewports: {
 *       customMobile: {
 *         name: 'Custom Mobile',
 *         styles: {
 *           width: '375px',
 *           height: '667px',
 *         },
 *       },
 *     },
 *   },
 * };
 * ```
 * 
 * ---
 * 
 * ## 5. Backgrounds Addon
 * 
 * Change background colors.
 * 
 * ### Configuration
 * ```typescript
 * parameters: {
 *   backgrounds: {
 *     default: 'light',
 *     values: [
 *       { name: 'light', value: '#ffffff' },
 *       { name: 'dark', value: '#000000' },
 *       { name: 'gray', value: '#f0f0f0' },
 *     ],
 *   },
 * }
 * ```
 * 
 * ### Global Setup
 * ```typescript
 * // .storybook/preview.ts
 * export const parameters = {
 *   backgrounds: {
 *     default: 'light',
 *     values: [
 *       { name: 'light', value: '#f8f9fa' },
 *       { name: 'dark', value: '#212529' },
 *     ],
 *   },
 * };
 * ```
 * 
 * ---
 * 
 * ## 6. Measure & Outline Addons
 * 
 * Visual debugging tools.
 * 
 * ### Usage
 * - Click measure icon to see element dimensions
 * - Click outline icon to see element boundaries
 * 
 * ### No configuration needed!
 * 
 * ---
 * 
 * ## 7. Accessibility (a11y) Addon
 * 
 * Automated accessibility testing.
 * 
 * ### Global Configuration
 * ```typescript
 * parameters: {
 *   a11y: {
 *     element: '#storybook-root',
 *     config: {
 *       rules: [
 *         { id: 'color-contrast', enabled: true },
 *         { id: 'label', enabled: true },
 *       ],
 *     },
 *     options: {
 *       runOnly: {
 *         type: 'tag',
 *         values: ['wcag2a', 'wcag2aa'],
 *       },
 *     },
 *   },
 * }
 * ```
 * 
 * ### Disable for Story
 * ```typescript
 * parameters: {
 *   a11y: { disable: true },
 * }
 * ```
 * 
 * ---
 * 
 * ## 8. Links Addon
 * 
 * Create navigation between stories.
 * 
 * ### Usage
 * ```typescript
 * import { linkTo } from '@storybook/addon-links';
 * 
 * args: {
 *   onClick: linkTo('Button', 'Primary'),
 * }
 * ```
 * 
 * ---
 * 
 * ## 9. Interactions Addon
 * 
 * Debug play function interactions.
 * 
 * ### Features
 * - Step through interactions
 * - Pause/resume execution
 * - View interaction logs
 * - Debug failures
 * 
 * ### Usage
 * Play functions run automatically and show in Interactions panel.
 * 
 * ---
 * 
 * ## 10. Custom Addons
 * 
 * Create your own addons.
 * 
 * ### Addon Structure
 * ```typescript
 * import { addons, types } from '@storybook/manager-api';
 * 
 * addons.register('my-addon', () => {
 *   addons.add('my-addon/panel', {
 *     type: types.PANEL,
 *     title: 'My Panel',
 *     render: ({ active }) => (
 *       active ? <div>Panel Content</div> : null
 *     ),
 *   });
 * });
 * ```
 * 
 * ---
 * 
 * ## Tags System
 * 
 * Organize and filter stories.
 * 
 * ### Common Tags
 * ```typescript
 * tags: ['autodocs', 'test', 'dev-only']
 * ```
 * 
 * ### Tag Functions
 * - `autodocs` - Generate docs page
 * - `test` - Include in test runner
 * - `dev-only` - Hide in production build
 * 
 * ### Filtering by Tags
 * ```bash
 * npm run storybook -- --tags test
 * ```
 * 
 * ---
 * 
 * ## Sharing & Publishing
 * 
 * ### 1. Build Static Storybook
 * ```bash
 * npm run build-storybook
 * ```
 * 
 * ### 2. Deploy Options
 * - **Netlify/Vercel**: Deploy `storybook-static` folder
 * - **Chromatic**: `npx chromatic --project-token=<token>`
 * - **GitHub Pages**: Build and push to gh-pages branch
 * 
 * ### 3. Share Stories
 * ```typescript
 * // Export stories for reuse
 * export { Primary, Secondary } from './Button.stories';
 * ```
 * 
 * ### 4. Publish as NPM Package
 * ```json
 * {
 *   "name": "@company/design-system",
 *   "main": "dist/index.js",
 *   "files": ["dist", "storybook-static"]
 * }
 * ```
 * 
 * ---
 * 
 * ## Performance Tips
 * 
 * ### 1. Lazy Loading
 * ```typescript
 * const LazyComponent = lazy(() => import('./Heavy'));
 * ```
 * 
 * ### 2. Static Builds
 * ```bash
 * npm run build-storybook -- --webpack-stats-json
 * ```
 * 
 * ### 3. Disable Addons
 * ```typescript
 * parameters: {
 *   docs: { disable: true },
 *   actions: { disable: true },
 * }
 * ```
 * 
 * ---
 * 
 * ## Keyboard Shortcuts
 * 
 * - `S` - Toggle sidebar
 * - `D` - Toggle docs/canvas
 * - `F` - Toggle fullscreen
 * - `A` - Toggle addons panel
 * - `/` - Search stories
 * - `Ctrl+C` - Copy canvas link
 * 
 * ---
 * 
 * ## Resources
 * 
 * - [Addons Catalog](https://storybook.js.org/addons)
 * - [Writing Addons](https://storybook.js.org/docs/addons/writing-addons)
 * - [API Reference](https://storybook.js.org/docs/api)
 */
const meta: Meta = {
  title: 'Documentation/Addons & Features',
  parameters: {
    docs: {
      page: () => null,
    },
  },
  tags: ['autodocs'],
};

export default meta;

export const AddonsDocumentation = {};
