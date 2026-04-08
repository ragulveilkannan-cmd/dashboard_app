# Dashboard Storybook Documentation

Comprehensive Storybook implementation covering all advanced features including args, parameters, decorators, play functions, loaders, testing, and more.

## 📁 Project Structure

```
src/
├── components/
│   ├── BarChart/
│   │   ├── BarChart.tsx
│   │   ├── BarChart.css
│   │   ├── BarChart.stories.tsx       # 7 stories with advanced features
│   │   └── BarChart.test.tsx
│   ├── LineChart/
│   │   ├── LineChart.tsx
│   │   ├── LineChart.css
│   │   ├── LineChart.stories.tsx      # 8 stories with loaders & a11y
│   │   └── LineChart.test.tsx
│   ├── PieChart/
│   │   ├── PieChart.tsx
│   │   ├── PieChart.css
│   │   ├── PieChart.stories.tsx       # 10 stories with mocking
│   │   └── PieChart.test.tsx
│   ├── VirtualizedTable/
│   │   ├── VirtualizedTable.tsx
│   │   ├── VirtualizedTable.css
│   │   ├── VirtualizedTable.stories.tsx # 12 performance stories
│   │   └── VirtualizedTable.test.tsx
│   └── Dashboard/
│       ├── Dashboard.tsx
│       ├── Dashboard.css
│       ├── Dashboard.stories.tsx       # 7 page-level stories
│       └── Dashboard.test.tsx
└── stories/
    ├── CompositeComponents.stories.tsx # Multiple component examples
    ├── TestingGuide.stories.mdx.tsx   # Testing documentation
    ├── AddonsGuide.stories.tsx        # Addons reference
    ├── TESTING.md                     # Test setup guide
    ├── SHARING.md                     # Publishing guide
    └── README.md                      # This file
```

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start Storybook
npm run storybook

# Build Storybook for production
npm run build-storybook
```

### Testing

```bash
# Run Storybook tests
npm run test-storybook

# Run with coverage
npm run test-storybook:coverage

# Watch mode
npm run test-storybook:watch
```

## 📚 Features Covered

### 1. Args & ArgTypes

All component stories include comprehensive control definitions:

```typescript
argTypes: {
  data: { control: 'object', description: 'Chart data array' },
  width: { control: { type: 'range', min: 200, max: 1200, step: 50 } },
  color: { control: 'color' },
  showLabels: { control: 'boolean' },
}
```

**Control Types:**
- `boolean` - Toggle switch
- `text` - Text input
- `number` / `range` - Number slider
- `color` - Color picker
- `select` - Dropdown
- `radio` - Radio buttons
- `object` - JSON editor
- `array` - Array editor

**See:** All `*.stories.tsx` files for examples.

### 2. Parameters

Story-level and global configuration:

```typescript
parameters: {
  docs: { description: { story: 'Story description' } },
  backgrounds: { default: 'dark', values: [...] },
  viewport: { defaultViewport: 'mobile1' },
  a11y: { config: { rules: [...] } },
  chromatic: { delay: 300 },
}
```

**Parameter Types:**
- `docs` - Documentation config
- `backgrounds` - Background colors
- `viewport` - Responsive viewports
- `a11y` - Accessibility rules
- `chromatic` - Visual testing config
- `layout` - Canvas layout (centered, fullscreen, padded)

**See:** [AddonsGuide.stories.tsx](./AddonsGuide.stories.tsx)

### 3. Decorators

Component wrappers for context, theming, and styling:

```typescript
// Single decorator
decorators: [
  (Story) => (
    <div style={{ padding: '2rem' }}>
      <Story />
    </div>
  ),
],

// Multiple decorators (applied in order)
decorators: [ThemeDecorator, PaddingDecorator, BorderDecorator],
```

**Use Cases:**
- Theme providers
- Context providers
- Layout wrappers
- Mock data injection
- Global styles

**See:** [BarChart.stories.tsx](../components/BarChart/BarChart.stories.tsx) - `WithThemeDecorator` story

### 4. Play Functions

Automated interaction testing:

```typescript
play: async ({ canvasElement, args }) => {
  const canvas = within(canvasElement);
  
  // Find elements
  const button = canvas.getByRole('button');
  
  // Simulate interactions
  await userEvent.click(button);
  await userEvent.type(input, 'Hello');
  
  // Assertions
  await expect(button).toBeInTheDocument();
  await expect(args.onClick).toHaveBeenCalled();
}
```

**Available Functions:**
- `within()` - Scoped queries
- `userEvent` - User interactions (click, type, hover)
- `expect()` - Jest-style assertions
- `waitFor()` - Async waiting
- `screen` - Global queries

**See:** 
- [LineChart.stories.tsx](../components/LineChart/LineChart.stories.tsx) - `WithInteraction`
- [VirtualizedTable.stories.tsx](../components/VirtualizedTable/VirtualizedTable.stories.tsx) - `WithInteraction`
- [Dashboard.stories.tsx](../components/Dashboard/Dashboard.stories.tsx) - `WithInteraction`

### 5. Loaders

Async data fetching before story render:

```typescript
loaders: [
  async () => ({
    data: await fetchData(),
  }),
],
render: (args, { loaded: { data } }) => <Component {...args} data={data} />
```

**Use Cases:**
- API calls
- Mock data generation
- Async computations
- External resource loading

**See:**
- [BarChart.stories.tsx](../components/BarChart/BarChart.stories.tsx) - `WithAsyncData`
- [LineChart.stories.tsx](../components/LineChart/LineChart.stories.tsx) - `WithAsyncLoader`
- [PieChart.stories.tsx](../components/PieChart/PieChart.stories.tsx) - Multiple loaders

### 6. Tags

Story organization and filtering:

```typescript
tags: ['autodocs', 'test', 'chart', 'performance', 'a11y']
```

**Built-in Tags:**
- `autodocs` - Generate docs page
- `test` - Include in test runner
- `dev-only` - Hide in production builds
- `!dev` - Hide in development
- `!autodocs` - Exclude from docs

**Custom Tags:**
- `chart` - Chart components
- `performance` - Performance tests
- `a11y` - Accessibility stories
- `page` - Full page examples

**See:** All story files use tags extensively.

### 7. Component Hierarchy

Organized story structure:

```
Dashboard/
├── Charts/
│   ├── BarChart/
│   │   ├── Default
│   │   ├── WithInteraction
│   │   └── CustomColors
│   ├── LineChart/
│   └── PieChart/
├── Components/
│   └── VirtualizedTable/
├── Pages/
│   └── Dashboard/
└── Examples/
    ├── CompositeComponents/
    └── Guides/
```

**See:** Storybook sidebar for full hierarchy.

### 8. Mocking

Mock data, services, and modules:

```typescript
// Mock functions
const handleClick = fn();

// Mock services
const mockService = {
  fetchData: async () => [...],
  updateData: fn(),
};

// Mock modules
vi.mock('./api', () => ({ fetchData: vi.fn() }));
```

**See:**
- [PieChart.stories.tsx](../components/PieChart/PieChart.stories.tsx) - `mockDataService`
- [VirtualizedTable.stories.tsx](../components/VirtualizedTable/VirtualizedTable.stories.tsx) - `fn()` for callbacks

### 9. Pages & Screens

Full page-level stories:

```typescript
export default {
  title: 'Pages/Dashboard',
  component: Dashboard,
  parameters: {
    layout: 'fullscreen',
  },
};
```

**See:** [Dashboard.stories.tsx](../components/Dashboard/Dashboard.stories.tsx)

### 10. Multiple Components

Compose multiple components in one story:

```typescript
const ChartGrid = () => (
  <div className="chart-grid">
    <LineChart {...} />
    <BarChart {...} />
    <PieChart {...} />
  </div>
);
```

**See:** [CompositeComponents.stories.tsx](./CompositeComponents.stories.tsx)

### 11. Testing

#### Test Runner

```bash
npm run test-storybook
```

#### Interaction Tests

Stories with `play` functions automatically become tests.

#### Coverage

```bash
npm run test-storybook:coverage
```

**See:** [TESTING.md](./TESTING.md) and [TestingGuide.stories.mdx.tsx](./TestingGuide.stories.mdx.tsx)

### 12. Accessibility

Automated a11y testing with axe-core:

```typescript
parameters: {
  a11y: {
    config: {
      rules: [
        { id: 'color-contrast', enabled: true },
        { id: 'label', enabled: true },
      ],
    },
  },
}
```

**See:**
- [LineChart.stories.tsx](../components/LineChart/LineChart.stories.tsx) - `WithAccessibility`
- [Dashboard.stories.tsx](../components/Dashboard/Dashboard.stories.tsx) - `WithAccessibility`

### 13. Addons

#### Core Addons Used

- **Controls** - Interactive props
- **Actions** - Event logging
- **Docs** - Auto-documentation
- **Viewport** - Responsive testing
- **Backgrounds** - Theme testing
- **Measure** - Dimension tools
- **Outline** - Layout debugging
- **a11y** - Accessibility checker
- **Interactions** - Play function debugger

**See:** [AddonsGuide.stories.tsx](./AddonsGuide.stories.tsx)

## 📖 Documentation Stories

### TestingGuide

Comprehensive testing documentation with examples:
- Test runner setup
- Interaction tests
- Coverage reports
- Accessibility tests
- Visual regression
- Best practices

**View:** Open Storybook → Guides → Testing Guide

### AddonsGuide

Complete addons reference:
- All built-in addons
- Configuration examples
- Custom addon creation
- Performance tips
- Keyboard shortcuts

**View:** Open Storybook → Guides → Addons Guide

## 🎨 Story Examples by Topic

### Basic Stories
- **Default states:** All components have default stories
- **Variants:** Different configurations (sizes, colors, layouts)

### Advanced Stories
- **Interaction Testing:** [Dashboard/WithInteraction](../components/Dashboard/Dashboard.stories.tsx)
- **Async Data Loading:** [BarChart/WithAsyncData](../components/BarChart/BarChart.stories.tsx)
- **Performance Testing:** [VirtualizedTable/Performance100kRows](../components/VirtualizedTable/VirtualizedTable.stories.tsx)
- **Accessibility:** [LineChart/WithAccessibility](../components/LineChart/LineChart.stories.tsx)
- **Responsive Design:** [Dashboard/TabletView](../components/Dashboard/Dashboard.stories.tsx)

### Edge Cases
- **Empty Data:** [PieChart/EmptyData](../components/PieChart/PieChart.stories.tsx)
- **Single Item:** [PieChart/SingleSegment](../components/PieChart/PieChart.stories.tsx)
- **Large Datasets:** [VirtualizedTable/Performance100kRows](../components/VirtualizedTable/VirtualizedTable.stories.tsx)

### Composite Examples
- **Chart Grid:** [CompositeComponents/ChartGrid](./CompositeComponents.stories.tsx)
- **Dashboard Layout:** [Dashboard/Default](../components/Dashboard/Dashboard.stories.tsx)
- **Comparison Views:** [CompositeComponents/ComparisonView](./CompositeComponents.stories.tsx)

## 🔧 Configuration Files

### .storybook/main.ts
- Stories glob patterns
- Addon registration
- Framework configuration
- Build settings

### .storybook/preview.ts
- Global decorators
- Global parameters
- ArgTypes definitions
- Theme configuration

## 📊 Story Statistics

| Component | Stories | Play Functions | Loaders | Decorators |
|-----------|---------|----------------|---------|------------|
| BarChart | 7 | 1 | 2 | 3 |
| LineChart | 8 | 1 | 3 | 2 |
| PieChart | 10 | 2 | 4 | 2 |
| VirtualizedTable | 12 | 2 | 5 | 1 |
| Dashboard | 7 | 2 | 3 | 1 |
| CompositeComponents | 6 | 1 | 0 | 2 |
| **Total** | **50** | **9** | **17** | **11** |

## 🚢 Publishing & Sharing

### Build for Production

```bash
npm run build-storybook
```

Output: `storybook-static/` directory

### Deployment Options

- **Chromatic** - Visual testing + hosting
- **Vercel** - Easy deployment
- **Netlify** - Drag & drop or Git
- **GitHub Pages** - Free hosting
- **AWS S3** - Custom domains

**See:** [SHARING.md](./SHARING.md) for detailed guides.

## 🎯 Best Practices

### Story Organization
1. One story per use case
2. Descriptive names (e.g., `WithAsyncData`, not `Story2`)
3. Use hierarchy for grouping
4. Tag stories appropriately

### Testing
1. Add play functions for interactions
2. Test edge cases (empty, error states)
3. Include accessibility tests
4. Mock external dependencies

### Documentation
1. Add descriptions to stories
2. Document argTypes
3. Include usage examples
4. Write clear comments

### Performance
1. Use loaders for async data
2. Lazy load stories when possible
3. Optimize component renders
4. Test with realistic data sizes

## 🔗 Resources

- [Storybook Documentation](https://storybook.js.org/docs)
- [Interaction Testing](https://storybook.js.org/docs/writing-tests/interaction-testing)
- [Test Runner](https://github.com/storybookjs/test-runner)
- [Chromatic](https://www.chromatic.com/docs/)
- [Accessibility Testing](https://storybook.js.org/docs/writing-tests/accessibility-testing)

## 💡 Quick Start Checklist

- [✅] Component structure with separate CSS
- [✅] Basic stories with args
- [✅] Interactive controls with argTypes
- [✅] Documentation with parameters
- [✅] Decorators for context/theming
- [✅] Play functions for testing
- [✅] Loaders for async data
- [✅] Tags for organization
- [✅] Accessibility testing
- [✅] Page-level stories
- [✅] Composite examples
- [✅] Testing documentation
- [✅] Addons configuration
- [✅] Publishing guide

## 🤝 Contributing

When adding new stories:

1. Follow the existing folder structure
2. Include all required files (.tsx, .css, .stories.tsx, .test.tsx)
3. Add comprehensive argTypes
4. Include play functions for interactions
5. Add appropriate tags
6. Document usage in story descriptions
7. Test accessibility
8. Update this README if needed

---

**Last Updated:** 2024
**Storybook Version:** 10.2.17
**Stories Count:** 50+
**Coverage:** All major Storybook features
