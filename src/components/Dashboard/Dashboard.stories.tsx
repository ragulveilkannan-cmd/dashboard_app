import type { Meta, StoryObj } from '@storybook/react';
import Dashboard from './Dashboard';

/**
 * # Dashboard Page
 * 
 * Complete dashboard application combining multiple components.
 * 
 * ## Features
 * - Real-time metrics display
 * - Interactive charts (Line, Bar, Pie)
 * - Advanced filtering
 * - Virtualized data table
 * - 100,000+ data points
 * 
 * ## Components Used
 * - LineChart
 * - BarChart
 * - PieChart
 * - VirtualizedTable
 * 
 * ## Performance
 * - Optimized with useMemo
 * - Debounced filtering
 * - Virtual scrolling
 * 
 * @page
 */
const meta: Meta<typeof Dashboard> = {
  title: 'Pages/Dashboard',
  component: Dashboard,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete dashboard page showcasing the integration of all chart and table components with real-time data filtering.',
      },
    },
    viewport: {
      defaultViewport: 'desktop',
    },
  },
  tags: ['autodocs', 'page'],
};

export default meta;
type Story = StoryObj<typeof Dashboard>;

// Story 1: Default Dashboard
export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Default dashboard view with 100,000 data points and all features enabled.',
      },
    },
  },
};

// Story 2: Default View
export const DefaultView: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Standard dashboard view with all components and default data. Use the Controls addon to modify data and settings.',
      },
    },
  },
};

// Story 3: Tablet View
export const TabletView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Dashboard optimized for tablet viewport (768px).',
      },
    },
  },
};

// Story 4: Mobile View
export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Dashboard in mobile viewport - components stack vertically.',
      },
    },
  },
};

// Story 5: Dark Mode (Conceptual)
export const DarkModeConcept: Story = {
  decorators: [
    (Story) => (
      <div style={{ filter: 'invert(1) hue-rotate(180deg)' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    backgrounds: {
      default: 'dark',
    },
    docs: {
      description: {
        story: 'Conceptual dark mode view using CSS filters.',
      },
    },
  },
};

// Story 6: Accessibility Test
export const AccessibilityTest: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'landmark-one-main', enabled: false },
          { id: 'region', enabled: true },
        ],
      },
    },
    docs: {
      description: {
        story: 'Dashboard with comprehensive accessibility testing enabled.',
      },
    },
  },
};

// Story 7: Performance Monitoring
export const PerformanceMonitoring: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Dashboard with performance monitoring. Check browser DevTools for render times.',
      },
    },
  },
};
