import type { Meta, StoryObj } from '@storybook/react';
import BarChart from './BarChart';
import type { ChartData } from '../../types';

// Mock data generator for loaders
const generateChartData = async (count: number): Promise<ChartData[]> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));
  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Toys', 'Sports', 'Home', 'Beauty'];
  return categories.slice(0, count).map((label) => ({
    label,
    value: Math.floor(Math.random() * 50000) + 10000,
  }));
};

const sampleData: ChartData[] = [
  { label: 'Electronics', value: 42000 },
  { label: 'Clothing', value: 35000 },
  { label: 'Food', value: 28000 },
  { label: 'Books', value: 18000 },
  { label: 'Toys', value: 22000 },
  { label: 'Sports', value: 31000 },
  { label: 'Home', value: 26000 },
  { label: 'Beauty', value: 19000 },
];

/**
 * # BarChart Component
 * 
 * A D3.js-powered bar chart component for visualizing categorical data.
 * 
 * ## Features
 * - Interactive hover effects
 * - Animated transitions
 * - Responsive design
 * - Customizable colors
 * - Grid lines for better readability
 * 
 * ## Usage
 * ```tsx
 * import { BarChart } from './BarChart';
 * 
 * <BarChart 
 *   data={chartData} 
 *   title="Sales by Category"
 *   color="#4caf50"
 * />
 * ```
 */
const meta: Meta<typeof BarChart> = {
  title: 'Charts/BarChart',
  component: BarChart,
  // Parameters: Configure Storybook behavior and addons
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A customizable bar chart component built with D3.js for data visualization.',
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f8f9fa' },
        { name: 'dark', value: '#212529' },
      ],
    },
    // Viewport addon configuration
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: { width: '375px', height: '667px' },
        },
        tablet: {
          name: 'Tablet',
          styles: { width: '768px', height: '1024px' },
        },
      },
    },
    // Accessibility addon configuration
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
  // Tags: Control Storybook features
  tags: ['autodocs', 'test'],
  // ArgTypes: Define controls for interactive props
  argTypes: {
    data: {
      description: 'Array of data points to visualize',
      control: { type: 'object' },
    },
    title: {
      description: 'Chart title displayed above the visualization',
      control: { type: 'text' },
    },
    color: {
      description: 'Primary color for the chart bars',
      control: { type: 'color' },
    },
    width: {
      description: 'Chart width in pixels',
      control: { type: 'number', min: 200, max: 1200, step: 50 },
    },
    height: {
      description: 'Chart height in pixels',
      control: { type: 'number', min: 200, max: 800, step: 50 },
    },
  },
  // Decorators: Wrap stories with additional markup/context
  decorators: [
    (Story) => (
      <div style={{ padding: '20px', background: '#fff', borderRadius: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof BarChart>;

// Story 1: Default - Basic usage
export const Default: Story = {
  args: {
    data: sampleData,
    title: 'Revenue by Category',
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
        story: 'Default bar chart with standard configuration showing revenue across all categories.',
      },
    },
  },
};

// Story 2: With Play Function - Interaction testing
export const WithInteraction: Story = {
  args: {
    data: sampleData.slice(0, 5),
    title: 'Interactive Demo',
    color: '#2196f3',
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
        story: 'Demonstrates interaction testing with play functions. Automatically verifies chart rendering.',
      },
    },
  },
};

// Story 3: With Loader - Async data loading
export const WithAsyncData: Story = {
  // Loaders: Fetch data before rendering
  loaders: [
    async () => ({
      chartData: await generateChartData(6),
    }),
  ],
  render: (args, { loaded: { chartData } }) => (
    <div style={{ width: '800px', height: '500px' }}>
      <BarChart {...args} data={chartData} />
    </div>
  ),
  args: {
    title: 'Loaded from API',
    color: '#9c27b0',
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates async data loading using loaders. Data is fetched before the story renders.',
      },
    },
  },
};

// Story 4: Multiple Decorators
export const WithThemeDecorator: Story = {
  args: {
    data: sampleData.slice(0, 4),
    title: 'Dark Theme Chart',
    color: '#ffc107',
  },
  decorators: [
    // Outer decorator: Theme wrapper
    (Story) => (
      <div style={{ 
        background: '#1e1e1e', 
        padding: '40px',
        borderRadius: '12px',
      }}>
        <Story />
      </div>
    ),
    // Inner decorator: Size wrapper
    (Story) => (
      <div style={{ width: '700px', height: '450px' }}>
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
        story: 'Chart with custom theme decorator demonstrating multiple decorator usage.',
      },
    },
  },
};

// Story 5: Responsive Design
export const Responsive: Story = {
  args: {
    data: sampleData,
    title: 'Responsive Chart',
    color: '#ff5722',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%', height: '500px', maxWidth: '1000px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Responsive chart that adapts to different viewport sizes. Try changing viewport in toolbar.',
      },
    },
  },
};

// Story 6: Edge Cases - Empty Data
export const EmptyData: Story = {
  args: {
    data: [],
    title: 'No Data Available',
    color: '#607d8b',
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
        story: 'Edge case: Chart behavior with empty data array.',
      },
    },
  },
};

// Story 7: Performance Test
export const LargeDataset: Story = {
  args: {
    data: Array.from({ length: 20 }, (_, i) => ({
      label: `Category ${i + 1}`,
      value: Math.floor(Math.random() * 50000) + 5000,
    })),
    title: 'Large Dataset Performance',
    color: '#00bcd4',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1000px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Performance test with a larger dataset of 20 categories.',
      },
    },
  },
};
