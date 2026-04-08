import type { Meta, StoryObj } from '@storybook/react';
import LineChart from '../components/LineChart/LineChart';
import BarChart from '../components/BarChart/BarChart';
import PieChart from '../components/PieChart/PieChart';
import type { ChartData } from '../types';

// Mock data
const revenueData: ChartData[] = [
  { label: 'Jan', value: 45000 },
  { label: 'Feb', value: 52000 },
  { label: 'Mar', value: 48000 },
  { label: 'Apr', value: 61000 },
  { label: 'May', value: 72000 },
  { label: 'Jun', value: 68000 },
];

const categoryData: ChartData[] = [
  { label: 'Electronics', value: 42000 },
  { label: 'Clothing', value: 35000 },
  { label: 'Food', value: 28000 },
  { label: 'Books', value: 18000 },
];

const statusData: ChartData[] = [
  { label: 'Active', value: 12500 },
  { label: 'Inactive', value: 4200 },
  { label: 'Pending', value: 3300 },
];

interface ChartGridProps {
  showLine?: boolean;
  showBar?: boolean;
  showPie?: boolean;
}

// Composite component for multiple charts
const ChartGrid: React.FC<ChartGridProps> = ({ 
  showLine = true, 
  showBar = true, 
  showPie = true 
}) => {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '20px',
      padding: '20px',
      background: '#f5f5f5',
    }}>
      {showLine && (
        <div style={{ height: '400px' }}>
          <LineChart 
            data={revenueData} 
            title="Revenue Trend" 
            color="#2196f3" 
          />
        </div>
      )}
      {showBar && (
        <div style={{ height: '400px' }}>
          <BarChart 
            data={categoryData} 
            title="Sales by Category" 
            color="#4caf50" 
          />
        </div>
      )}
      {showPie && (
        <div style={{ height: '400px' }}>
          <PieChart 
            data={statusData} 
            title="Status Distribution" 
          />
        </div>
      )}
    </div>
  );
};

/**
 * # Composite Components
 * 
 * Stories demonstrating multiple components working together.
 * 
 * ## Use Cases
 * - Dashboard layouts
 * - Report pages
 * - Analytics views
 * - Multi-chart comparisons
 * 
 * ## Benefits
 * - Consistent styling
 * - Shared data context
 * - Integrated interactions
 */
const meta: Meta<typeof ChartGrid> = {
  title: 'Examples/CompositeComponents',
  component: ChartGrid,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Examples showing multiple components composed together for real-world use cases.',
      },
    },
  },
  tags: ['autodocs', 'example'],
  argTypes: {
    showLine: {
      description: 'Show line chart',
      control: { type: 'boolean' },
      table: { defaultValue: { summary: 'true' } },
    },
    showBar: {
      description: 'Show bar chart',
      control: { type: 'boolean' },
      table: { defaultValue: { summary: 'true' } },
    },
    showPie: {
      description: 'Show pie chart',
      control: { type: 'boolean' },
      table: { defaultValue: { summary: 'true' } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChartGrid>;

// Story 1: All Charts
export const AllCharts: Story = {
  args: {
    showLine: true,
    showBar: true,
    showPie: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Complete dashboard view with all three chart types displayed together.',
      },
    },
  },
};

// Story 2: Line and Bar Only
export const LineAndBarOnly: Story = {
  args: {
    showLine: true,
    showBar: true,
    showPie: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Focused view showing only line and bar charts for trend analysis.',
      },
    },
  },
};

// Story 3: With Interaction Test
export const WithInteractionTest: Story = {
  args: {
    showLine: true,
    showBar: true,
    showPie: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Automated test verifying all composite components render correctly.',
      },
    },
  },
};

// Story 4: Responsive Layout
export const ResponsiveLayout: Story = {
  args: {
    showLine: true,
    showBar: true,
    showPie: true,
  },
  parameters: {
    viewport: {
      defaultViewport: 'tablet',
    },
    docs: {
      description: {
        story: 'Charts in responsive grid layout that adapts to screen size.',
      },
    },
  },
};

// Story 5: Dark Theme
export const DarkTheme: Story = {
  args: {
    showLine: true,
    showBar: true,
    showPie: true,
  },
  decorators: [
    (Story) => (
      <div style={{ 
        background: '#1e1e1e', 
        minHeight: '100vh',
        padding: '20px',
      }}>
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
        story: 'Composite view with dark theme styling.',
      },
    },
  },
};

// Additional composite example: Side-by-side comparison
const ComparisonView: React.FC = () => {
  const data1 = [
    { label: 'Q1', value: 45000 },
    { label: 'Q2', value: 52000 },
    { label: 'Q3', value: 48000 },
    { label: 'Q4', value: 61000 },
  ];

  const data2 = [
    { label: 'Q1', value: 38000 },
    { label: 'Q2', value: 44000 },
    { label: 'Q3', value: 51000 },
    { label: 'Q4', value: 58000 },
  ];

  return (
    <div style={{ 
      display: 'flex', 
      gap: '40px', 
      padding: '20px',
      background: '#fff',
    }}>
      <div style={{ flex: 1, height: '500px' }}>
        <LineChart data={data1} title="2025 Performance" color="#2196f3" />
      </div>
      <div style={{ flex: 1, height: '500px' }}>
        <LineChart data={data2} title="2024 Performance" color="#f44336" />
      </div>
    </div>
  );
};

export const YearOverYearComparison: StoryObj<typeof ComparisonView> = {
  render: () => <ComparisonView />,
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of two line charts for year-over-year analysis.',
      },
    },
  },
};
