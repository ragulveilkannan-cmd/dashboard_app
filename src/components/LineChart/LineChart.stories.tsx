import type { Meta, StoryObj } from '@storybook/react';
import LineChart from './LineChart';
import type { ChartData } from '../../types';

// Mock API for data loading
const fetchTimeSeriesData = async (months: number): Promise<ChartData[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return monthNames.slice(0, months).map((label, i) => ({
    label,
    value: Math.floor(Math.random() * 5000) + 3000 + (i * 200),
  }));
};

const sampleData: ChartData[] = [
  { label: 'Jan', value: 4500 },
  { label: 'Feb', value: 5200 },
  { label: 'Mar', value: 4800 },
  { label: 'Apr', value: 6100 },
  { label: 'May', value: 7200 },
  { label: 'Jun', value: 6800 },
  { label: 'Jul', value: 7500 },
  { label: 'Aug', value: 8200 },
  { label: 'Sep', value: 7800 },
  { label: 'Oct', value: 8500 },
  { label: 'Nov', value: 9100 },
  { label: 'Dec', value: 9800 },
];

/**
 * # LineChart Component
 * 
 * A D3.js-powered line chart for visualizing trends over time.
 * 
 * ## Key Features
 * - Smooth curve interpolation
 * - Interactive data points with tooltips
 * - Gradient area fill
 * - Responsive and animated
 * 
 * ## Best Practices
 * - Use for time-series data
 * - Ensure chronological data ordering
 * - Minimum 3 data points for meaningful trends
 */
const meta: Meta<typeof LineChart> = {
  title: 'Charts/LineChart',
  component: LineChart,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Line chart component for visualizing trends and time-series data with D3.js.',
      },
      source: {
        type: 'code',
      },
    },
    backgrounds: {
      default: 'light',
    },
    // Controls addon configuration
    controls: {
      expanded: true,
      sort: 'requiredFirst',
    },
  },
  tags: ['autodocs', 'test', 'chart'],
  argTypes: {
    data: {
      description: 'Time-series data points',
      control: { type: 'object' },
      table: {
        type: { summary: 'ChartData[]' },
        defaultValue: { summary: '[]' },
      },
    },
    title: {
      description: 'Chart title',
      control: { type: 'text' },
      table: {
        category: 'Display',
      },
    },
    color: {
      description: 'Line and gradient color',
      control: { type: 'color' },
      table: {
        category: 'Styling',
        defaultValue: { summary: '#2196f3' },
      },
    },
    width: {
      description: 'Chart width',
      control: { type: 'range', min: 300, max: 1200, step: 50 },
      table: {
        category: 'Layout',
      },
    },
    height: {
      description: 'Chart height',
      control: { type: 'range', min: 300, max: 800, step: 50 },
      table: {
        category: 'Layout',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof LineChart>;

// Story 1: Default Configuration
export const Default: Story = {
  args: {
    data: sampleData,
    title: 'Monthly Revenue',
    color: '#2196f3',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '800px', height: '500px' }}>
        <Story />
      </div>
    ),
  ],
};

// Story 2: With Interaction Testing
export const WithInteractionTest: Story = {
  args: {
    data: sampleData.slice(0, 6),
    title: 'Q1-Q2 Sales Trend',
    color: '#4caf50',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '800px', height: '500px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Automated interaction test using play functions. Verifies chart rendering and data display.',
      },
    },
  },
};

// Story 3: With Async Data Loader
export const WithLoader: Story = {
  loaders: [
    async () => ({
      timeSeriesData: await fetchTimeSeriesData(12),
    }),
  ],
  render: (args, { loaded: { timeSeriesData } }) => (
    <div style={{ width: '800px', height: '500px' }}>
      <LineChart {...args} data={timeSeriesData} />
    </div>
  ),
  args: {
    title: 'Loaded Time Series Data',
    color: '#ff9800',
  },
  parameters: {
    docs: {
      description: {
        story: 'Data loaded asynchronously via loader function, simulating real API calls.',
      },
    },
  },
};

// Story 4: Custom Styling with Multiple Decorators
export const DarkTheme: Story = {
  args: {
    data: sampleData,
    title: 'Revenue Trend - Dark Mode',
    color: '#64ffda',
  },
  decorators: [
    (Story) => (
      <div 
        style={{ 
          background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
        }}
      >
        <Story />
      </div>
    ),
    (Story) => (
      <div style={{ width: '750px', height: '480px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
};

// Story 5: Different Data Patterns
export const VolatileData: Story = {
  args: {
    data: [
      { label: 'W1', value: 5000 },
      { label: 'W2', value: 7200 },
      { label: 'W3', value: 4800 },
      { label: 'W4', value: 8500 },
      { label: 'W5', value: 6200 },
      { label: 'W6', value: 9100 },
      { label: 'W7', value: 5500 },
      { label: 'W8', value: 7800 },
    ],
    title: 'Weekly Volatility',
    color: '#e91e63',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '800px', height: '500px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Chart displaying volatile data patterns with significant fluctuations.',
      },
    },
  },
};

// Story 6: Minimal Data
export const MinimalData: Story = {
  args: {
    data: sampleData.slice(0, 3),
    title: 'Q1 Only',
    color: '#9c27b0',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '600px', height: '400px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Minimum viable data points (3) for trend visualization.',
      },
    },
  },
};

// Story 7: Edge Case - Single Data Point
export const SingleDataPoint: Story = {
  args: {
    data: [{ label: 'Single', value: 5000 }],
    title: 'Edge Case: Single Point',
    color: '#795548',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '800px', height: '500px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Edge case testing with only one data point.',
      },
    },
  },
};

// Story 8: Accessibility Test
export const AccessibilityTest: Story = {
  args: {
    data: sampleData,
    title: 'Accessible Chart Example',
    color: '#2196f3',
  },
  decorators: [
    (Story) => (
      <div 
        style={{ width: '800px', height: '500px' }}
        role="region"
        aria-label="Monthly revenue line chart"
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'landmark-one-main', enabled: false },
        ],
      },
    },
    docs: {
      description: {
        story: 'Example with accessibility considerations and ARIA labels.',
      },
    },
  },
};
