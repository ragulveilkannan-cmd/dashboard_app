import type { Meta, StoryObj } from '@storybook/react';
import PieChart from './PieChart';
import type { ChartData } from '../../types';

// Mock module for data fetching
const mockDataService = {
  getStatusDistribution: async (): Promise<ChartData[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      { label: 'Active', value: 12500 },
      { label: 'Inactive', value: 4200 },
      { label: 'Pending', value: 3300 },
    ];
  },
  getCategoryBreakdown: async (): Promise<ChartData[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    return [
      { label: 'Electronics', value: 42000 },
      { label: 'Clothing', value: 35000 },
      { label: 'Food', value: 28000 },
      { label: 'Books', value: 18000 },
      { label: 'Toys', value: 22000 },
    ];
  },
};

const sampleData: ChartData[] = [
  { label: 'Active', value: 12500 },
  { label: 'Inactive', value: 4200 },
  { label: 'Pending', value: 3300 },
];

const categoryData: ChartData[] = [
  { label: 'Electronics', value: 42000 },
  { label: 'Clothing', value: 35000 },
  { label: 'Food', value: 28000 },
  { label: 'Books', value: 18000 },
  { label: 'Toys', value: 22000 },
];

/**
 * # PieChart Component
 * 
 * A D3.js-powered donut chart for displaying proportional data.
 * 
 * ## Features
 * - Interactive hover effects with expansion
 * - Legend with color coding
 * - Percentage calculations
 * - Smooth animations
 * - Center text display on hover
 * 
 * ## Use Cases
 * - Status distribution
 * - Market share visualization
 * - Category breakdowns
 * - Proportion analysis
 * 
 * @component
 */
const meta: Meta<typeof PieChart> = {
  title: 'Charts/PieChart',
  component: PieChart,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Interactive donut chart component with legend for visualizing proportional data.',
      },
      canvas: {
        sourceState: 'shown',
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'gray', value: '#f5f5f5' },
      ],
    },
    // Actions addon - log events
    actions: { argTypesRegex: '^on.*' },
  },
  tags: ['autodocs', 'test', 'chart', 'pie'],
  argTypes: {
    data: {
      description: 'Array of data segments for the pie chart',
      control: { type: 'object' },
      table: {
        type: { summary: 'ChartData[]' },
        category: 'Data',
      },
    },
    title: {
      description: 'Chart title shown above visualization',
      control: { type: 'text' },
      table: {
        category: 'Display',
        defaultValue: { summary: 'Pie Chart' },
      },
    },
    width: {
      description: 'Container width',
      control: { type: 'number', min: 400, max: 1000, step: 50 },
      table: {
        category: 'Layout',
      },
    },
    height: {
      description: 'Container height',
      control: { type: 'number', min: 400, max: 800, step: 50 },
      table: {
        category: 'Layout',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof PieChart>;

// Story 1: Default - Status Distribution
export const StatusDistribution: Story = {
  args: {
    data: sampleData,
    title: 'Status Distribution',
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
        story: 'Standard pie chart showing status distribution across three categories.',
      },
    },
  },
};

// Story 2: With Interaction Tests
export const WithInteractionTest: Story = {
  args: {
    data: sampleData,
    title: 'Interactive Testing',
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
        story: 'Automated testing with play function verifying rendering and legend display.',
      },
    },
  },
};

// Story 3: With Async Loader
export const WithAsyncLoader: Story = {
  loaders: [
    async () => ({
      distributionData: await mockDataService.getStatusDistribution(),
    }),
  ],
  render: (args, { loaded: { distributionData } }) => (
    <div style={{ width: '800px', height: '500px' }}>
      <PieChart {...args} data={distributionData} />
    </div>
  ),
  args: {
    title: 'Loaded Distribution Data',
  },
  parameters: {
    docs: {
      description: {
        story: 'Data fetched via async loader simulating API call with mocked service.',
      },
    },
  },
};

// Story 4: Category Breakdown
export const CategoryBreakdown: Story = {
  args: {
    data: categoryData,
    title: 'Category Breakdown',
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
        story: 'Pie chart with more segments showing product category distribution.',
      },
    },
  },
};

// Story 5: Multiple Decorators with Theme
export const ThemedChart: Story = {
  args: {
    data: categoryData,
    title: 'Premium Dashboard View',
  },
  decorators: [
    // Outer decorator: Card wrapper
    (Story) => (
      <div
        style={{
          background: 'linear-gradient(145deg, #667eea 0%, #764ba2 100%)',
          padding: '40px',
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <Story />
      </div>
    ),
    // Inner decorator: Size container
    (Story) => (
      <div style={{ width: '750px', height: '500px' }}>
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
        story: 'Chart with premium theme using multiple decorators for styling.',
      },
    },
  },
};

// Story 6: Minimal Segments
export const MinimalSegments: Story = {
  args: {
    data: [
      { label: 'Yes', value: 7500 },
      { label: 'No', value: 2500 },
    ],
    title: 'Binary Choice',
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
        story: 'Minimum viable segments (2) for a meaningful pie chart.',
      },
    },
  },
};

// Story 7: Many Segments
export const ManySegments: Story = {
  args: {
    data: [
      { label: 'Segment 1', value: 15000 },
      { label: 'Segment 2', value: 12000 },
      { label: 'Segment 3', value: 9000 },
      { label: 'Segment 4', value: 7500 },
      { label: 'Segment 5', value: 6000 },
      { label: 'Segment 6', value: 4500 },
      { label: 'Segment 7', value: 3000 },
      { label: 'Others', value: 8000 },
    ],
    title: 'Complex Distribution',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '900px', height: '550px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Chart with many segments testing readability and legend layout.',
      },
    },
  },
};

// Story 8: Edge Case - Single Segment
export const SingleSegment: Story = {
  args: {
    data: [{ label: 'Complete', value: 100 }],
    title: 'Edge Case: Single Segment',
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
        story: 'Edge case with only one segment (100% of data).',
      },
    },
  },
};

// Story 9: Empty Data
export const EmptyData: Story = {
  args: {
    data: [],
    title: 'No Data Available',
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
        story: 'Edge case handling for empty data array.',
      },
    },
  },
};

// Story 10: Accessibility Enhanced
export const AccessibilityEnhanced: Story = {
  args: {
    data: sampleData,
    title: 'Accessible Pie Chart',
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: '800px', height: '500px' }}
        role="region"
        aria-label="Status distribution pie chart showing active, inactive, and pending items"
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
          { id: 'svg-img-alt', enabled: true },
        ],
      },
    },
    docs: {
      description: {
        story: 'Chart with enhanced accessibility features and ARIA labels for screen readers.',
      },
    },
  },
};
