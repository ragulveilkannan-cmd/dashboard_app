# Storybook Test Configuration

This directory contains test utilities and examples for comprehensive Storybook testing.

## Test Runner Setup

### Installation

```bash
npm install --save-dev @storybook/test-runner @storybook/test
```

### Running Tests

```bash
# Start Storybook first (in one terminal)
npm run storybook

# Run tests (in another terminal)
npm run test-storybook

# Run with coverage
npm run test-storybook -- --coverage

# Watch mode
npm run test-storybook -- --watch

# Run specific story
npm run test-storybook -- --stories="Button--primary"
```

## Test Types

### 1. Interaction Tests

Using `play` functions to test user interactions:

```typescript
export const WithInteraction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};
```

### 2. Accessibility Tests

Automated a11y testing with `@storybook/addon-a11y`:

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

### 3. Visual Regression Tests

Using Chromatic or Percy:

```typescript
parameters: {
  chromatic: {
    delay: 300,
    pauseAnimationAtEnd: true,
  },
}
```

### 4. Component Tests

Import stories in Vitest/Jest tests:

```typescript
import { composeStories } from '@storybook/react';
import * as stories from './Button.stories';

const { Primary } = composeStories(stories);

test('renders primary button', () => {
  render(<Primary />);
  expect(screen.getByRole('button')).toBeInTheDocument();
});
```

## Coverage Reports

After running with `--coverage`:

```
coverage/
├── lcov-report/
│   └── index.html
├── coverage-final.json
└── coverage-summary.json
```

Open `coverage/lcov-report/index.html` in your browser to view detailed reports.

## Test Configuration

### .storybook/test-runner.ts

```typescript
import type { TestRunnerConfig } from '@storybook/test-runner';

const config: TestRunnerConfig = {
  async preRender(page) {
    // Setup before each story
  },
  async postRender(page, context) {
    // Additional assertions
    const elementCount = await page.locator('body').count();
    expect(elementCount).toBe(1);
  },
};

export default config;
```

## CI/CD Integration

### GitHub Actions

```yaml
name: Test Storybook

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build-storybook --quiet
      - run: npx concurrently -k -s first -n "SB,TEST" -c "magenta,blue" \
          "npx http-server storybook-static --port 6006 --silent" \
          "npx wait-on tcp:6006 && npm run test-storybook"
```

## Best Practices

1. **Test Organization**
   - One test scenario per story
   - Use descriptive story names
   - Group related tests

2. **Performance**
   - Mock API calls
   - Use loaders for async data
   - Keep tests focused

3. **Accessibility**
   - Always enable a11y addon
   - Test keyboard navigation
   - Verify ARIA labels

4. **Coverage Goals**
   - Aim for >80% interaction coverage
   - Test edge cases
   - Document untestable scenarios

## Resources

- [Storybook Test Runner Docs](https://github.com/storybookjs/test-runner)
- [Interaction Testing Guide](https://storybook.js.org/docs/writing-tests/interaction-testing)
- [Component Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
