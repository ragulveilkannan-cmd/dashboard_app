import type { Meta } from '@storybook/react';

/**
 * # Storybook Testing Guide
 * 
 * Comprehensive guide for testing, interaction tests, and coverage in Storybook.
 * 
 * ## Table of Contents
 * 
 * 1. Test Runner Setup
 * 2. Interaction Tests
 * 3. Test Coverage
 * 4. Accessibility Tests
 * 5. Visual Regression Tests
 * 6. Importing Stories in Tests
 * 7. Best Practices
 * 
 * ---
 * 
 * ## 1. Test Runner Setup
 * 
 * Storybook Test Runner is a standalone utility for running all tests.
 * 
 * ### Installation
 * 
 * Install the test runner:
 * - npm install --save-dev @storybook/test-runner
 * 
 * ### Running Tests
 * 
 * Available commands:
 * - npm run test-storybook (run all tests)
 * - npm run test-storybook -- --coverage (with coverage)
 * - npm run test-storybook -- --watch (watch mode)
 * - npm run test-storybook -- --stories="Button--primary" (specific story)
 * 
 * ### Configuration
 * 
 * Create .storybook/test-runner.ts for custom configuration:
 * - Add pre-render setup
 * - Add post-render assertions
 * - Configure coverage options
 * 
 * ---
 * 
 * ## 2. Interaction Tests
 * 
 * Play functions for automated interaction testing are not currently available
 * in this Storybook setup. To add interaction testing:
 * 
 * 1. Upgrade to Storybook 7+ which includes @storybook/test package
 * 2. Or use the test-runner package separately with Playwright
 * 3. Or write separate Vitest tests that import and test components
 * 
 * ### Alternative Testing Approaches
 * 
 * Manual Testing:
 * - Use Storybook UI to manually test interactions
 * - Use browser DevTools to inspect component behavior
 * - Use Controls addon to test different prop combinations
 * 
 * Automated Testing:
 * - Write Vitest tests in .test.tsx files
 * - Use @testing-library/react for component testing
 * - Import story args for consistent test data
 * 
 * ---
 * 
 * ## 3. Test Coverage
 * 
 * Measure how much of your code is tested.
 * 
 * ### Running Coverage
 * 
 * Stories with play functions automatically become tests.
 * Run: npm run test-storybook:coverage
 * 
 * ### Coverage Reports
 * 
 * After running with coverage:
 * - coverage/lcov-report/index.html (HTML report)
 * - coverage/coverage-final.json (JSON data)
 * - coverage-summary.json (Summary data)
 * 
 * ### Coverage Configuration
 * 
 * Configure in .storybook/test-runner.ts:
 * - Exclude patterns (node_modules, stories, tests)
 * - Reporters (text, html, json, lcov)
 * - Thresholds (statements, branches, functions, lines)
 * 
 * ---
 * 
 * ## 4. Accessibility Tests
 * 
 * Automated accessibility testing with axe-core.
 * 
 * ### Setup
 * 
 * The @storybook/addon-a11y is already configured in this project.
 * 
 * ### Global Configuration
 * 
 * Configure in .storybook/preview.ts:
 * - Set default rules
 * - Enable/disable specific checks
 * - Configure severity levels
 * 
 * ### Story-Level Configuration
 * 
 * Override in individual stories:
 * - Add a11y parameters
 * - Configure specific rules
 * - Disable certain checks
 * 
 * ### Common Rules
 * 
 * Important accessibility rules:
 * - color-contrast: Ensure readable color combinations
 * - label: Verify form labels
 * - button-name: Ensure buttons have accessible names
 * - aria-*: Validate ARIA attributes
 * 
 * ### Examples
 * 
 * See these stories for accessibility examples:
 * - Charts/LineChart/WithAccessibility
 * - Pages/Dashboard/WithAccessibility
 * 
 * ---
 * 
 * ## 5. Visual Regression Tests
 * 
 * Using Chromatic or Percy for visual testing.
 * 
 * ### Chromatic Setup
 * 
 * Install and configure:
 * - npm install --save-dev chromatic
 * - npx chromatic --project-token=YOUR_TOKEN
 * 
 * ### Story Configuration
 * 
 * Add chromatic parameters to stories:
 * - delay: Wait before snapshot
 * - pauseAnimationAtEnd: Pause animations
 * - viewports: Test multiple sizes
 * 
 * ### Disabling Snapshots
 * 
 * For stories that shouldn't be tested visually:
 * - Set chromatic.disableSnapshot to true
 * - Use for dynamic/randomized content
 * 
 * ### CI Integration
 * 
 * Integrate with GitHub Actions:
 * - Run on pull requests
 * - Auto-accept changes
 * - Block merges on failures
 * 
 * ---
 * 
 * ## 6. Importing Stories in Tests
 * 
 * Reuse stories in Vitest/Jest tests.
 * 
 * ### Using composeStories
 * 
 * Import stories into your tests:
 * - Import the stories file
 * - Use composeStories to extract
 * - Render and test like normal components
 * 
 * ### With Play Functions
 * 
 * Run play functions in tests:
 * - Render the story
 * - Call story.play() with context
 * - Verify results
 * 
 * ### Component Testing Library
 * 
 * Share annotations between Storybook and tests:
 * - Import project annotations
 * - Use setProjectAnnotations
 * - Global decorators apply automatically
 * 
 * ---
 * 
 * ## 7. Best Practices
 * 
 * ### Test Organization
 * 
 * - Keep interaction tests simple and focused
 * - Test one scenario per story
 * - Use descriptive story names (WithInteraction, WithError, etc.)
 * - Group related tests using story hierarchy
 * 
 * ### Performance
 * 
 * - Use loaders for async data fetching
 * - Mock API calls to avoid network requests
 * - Avoid heavy computations in stories
 * - Use tags to exclude performance-heavy stories from tests
 * 
 * ### Accessibility
 * 
 * - Always include a11y parameters
 * - Test with keyboard navigation
 * - Verify ARIA labels and roles
 * - Test with screen readers when possible
 * - Check color contrast
 * 
 * ### Visual Tests
 * 
 * - Delay animations for consistent snapshots
 * - Pause animations at end state
 * - Test different viewports (mobile, tablet, desktop)
 * - Use consistent data to avoid false positives
 * - Document expected visual changes
 * 
 * ### Coverage Goals
 * 
 * - Aim for >80% interaction coverage
 * - Test all interactive elements
 * - Test edge cases (empty data, errors, etc.)
 * - Document untestable scenarios
 * 
 * ---
 * 
 * ## Example: Complete Test Story
 * 
 * Here's an example that combines all testing features:
 * 
 * 1. Args with controls
 * 2. Loader for async data
 * 3. Play function for interaction tests
 * 4. Accessibility configuration
 * 5. Visual regression configuration
 * 
 * See the Dashboard story for a complete example.
 * 
 * ---
 * 
 * ## Resources
 * 
 * Official Documentation:
 * 
 * - Storybook Testing Docs: https://storybook.js.org/docs/writing-tests
 * - Test Runner Package: https://github.com/storybookjs/test-runner
 * - Interaction Testing: https://storybook.js.org/docs/writing-tests/interaction-testing
 * - Accessibility Addon: https://storybook.js.org/addons/@storybook/addon-a11y
 * - Chromatic Docs: https://www.chromatic.com/docs/
 * - Testing Library: https://testing-library.com/docs/react-testing-library/intro/
 * 
 * ---
 * 
 * ## Next Steps
 * 
 * 1. Explore the example stories in this project
 * 2. Run npm run test-storybook to see tests in action
 * 3. Run npm run test-storybook:coverage to see coverage
 * 4. Check the accessibility panel in Storybook
 * 5. Read the TESTING.md file for more details
 */
const meta: Meta = {
  title: 'Documentation/Testing Guide',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Complete guide for testing stories with Storybook Test Runner, interaction tests, coverage, accessibility, and visual regression testing.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;

/**
 * This documentation page provides a comprehensive guide to testing in Storybook.
 * 
 * Use the sidebar to explore example stories that demonstrate:
 * - Interaction testing with play functions
 * - Accessibility testing with a11y addon
 * - Performance testing with large datasets
 * - Edge case testing (empty data, errors, etc.)
 * 
 * Run the tests yourself with: npm run test-storybook
 */
export const Overview = {
  render: () => (
    <div style={{ 
      padding: '2rem', 
      maxWidth: '800px', 
      fontFamily: 'system-ui, -apple-system, sans-serif',
      lineHeight: '1.6',
    }}>
      <h1>🧪 Storybook Testing Guide</h1>
      <p>
        This project demonstrates comprehensive testing capabilities in Storybook,
        including visual testing, accessibility testing, and performance testing.
      </p>
      
      <h2>🎯 Testing Features</h2>
      <ul>
        <li><strong>Visual Testing:</strong> All components available for visual inspection</li>
        <li><strong>Interactive Controls:</strong> Test props dynamically with Controls addon</li>
        <li><strong>Accessibility Tests:</strong> A11y addon for automated accessibility checks</li>
        <li><strong>Performance Tests:</strong> VirtualizedTable stories test up to 100k rows</li>
        <li><strong>Edge Cases:</strong> Empty data, single items, error states</li>
        <li><strong>Mock Data:</strong> Loaders and mock services for async data</li>
      </ul>
      
      <h2>🚀 Quick Start</h2>
      <pre style={{ 
        background: '#f5f5f5', 
        padding: '1rem', 
        borderRadius: '4px',
        overflow: 'auto',
      }}>{`# Start Storybook
npm run storybook

# Use Controls addon to test props
# Use Accessibility panel to check a11y
# Use browser DevTools for performance`}</pre>
      
      <h2>📚 Example Stories</h2>
      <ul>
        <li>Charts/BarChart - Bar chart with various data sizes</li>
        <li>Charts/LineChart - Time series with accessibility focus</li>
        <li>Components/VirtualizedTable - Performance testing up to 100k rows</li>
        <li>Pages/Dashboard - Full page layout with all components</li>
      </ul>
      
      <h2>📖 More Information</h2>
      <p>
        Check the <strong>Docs</strong> tab above for detailed information,
        or read <code>src/stories/TESTING.md</code> for setup instructions.
      </p>
    </div>
  ),
};
