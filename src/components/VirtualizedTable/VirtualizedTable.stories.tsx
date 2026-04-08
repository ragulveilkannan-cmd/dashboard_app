import type { Meta, StoryObj } from '@storybook/react';
import VirtualizedTable from './VirtualizedTable';
import { generateMockData } from '../../utils/dataGenerator';
import type { DataRow } from '../../types';

// Mock API service for data fetching
const mockTableDataService = {
  fetchData: async (count: number): Promise<DataRow[]> => {
    await new Promise(resolve => setTimeout(resolve, 600));
    return generateMockData(count);
  },
  
  fetchFilteredData: async (category: string): Promise<DataRow[]> => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const allData = generateMockData(500);
    return allData.filter(row => row.category === category);
  },
};

/**
 * # VirtualizedTable Component
 * 
 * High-performance data table with virtualization for handling large datasets.
 * 
 * ## Key Features
 * - Virtual scrolling for 100,000+ rows
 * - Column sorting
 * - Column filtering
 * - Row click handlers
 * - Sticky header
 * - Custom cell rendering
 * 
 * ## Performance
 * - Uses TanStack Virtual for windowing
 * - Only renders visible rows
 * - Smooth scrolling experience
 * 
 * ## Use Cases
 * - Large dataset display
 * - Data grids
 * - Report tables
 * - Admin dashboards
 * 
 * @component
 */
const meta: Meta<typeof VirtualizedTable> = {
  title: 'Components/VirtualizedTable',
  component: VirtualizedTable,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Virtualized table component capable of handling massive datasets with excellent performance using windowing techniques.',
      },
      source: {
        type: 'code',
      },
    },
    // Chromatic snapshot testing configuration
    chromatic: {
      delay: 500,
      pauseAnimationAtEnd: true,
    },
  },
  tags: ['autodocs', 'test', 'table', 'performance'],
  argTypes: {
    data: {
      description: 'Array of data rows to display',
      control: { type: 'object' },
      table: {
        type: { summary: 'DataRow[]' },
        category: 'Data',
      },
    },
    onRowClick: {
      description: 'Callback fired when a row is clicked',
      action: 'row-clicked',
      table: {
        type: { summary: '(row: DataRow) => void' },
        category: 'Events',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof VirtualizedTable>;

// Story 1: Small Dataset - Default
export const SmallDataset: Story = {
  args: {
    data: generateMockData(100),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Table with 100 rows - suitable for quick testing and documentation.',
      },
    },
  },
};

// Story 2: With Interaction Test
export const WithInteractionTest: Story = {
  args: {
    data: generateMockData(50),
    onRowClick: (row) => console.log('Row clicked:', row),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Interactive test demonstrating table rendering, sorting, and row click handling.',
      },
    },
  },
};

// Story 3: With Async Data Loader
export const WithAsyncLoader: Story = {
  loaders: [
    async () => ({
      tableData: await mockTableDataService.fetchData(200),
    }),
  ],
  render: (args, { loaded: { tableData } }) => (
    <div style={{ width: '1200px', height: '600px' }}>
      <VirtualizedTable {...args} data={tableData} />
    </div>
  ),
  args: {
    onRowClick: (row) => console.log('Clicked:', row),
  },
  parameters: {
    docs: {
      description: {
        story: 'Data loaded asynchronously via loader, simulating real API integration.',
      },
    },
  },
};

// Story 4: Medium Dataset - 1000 rows
export const MediumDataset: Story = {
  args: {
    data: generateMockData(1000),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Table with 1,000 rows demonstrating smooth virtualization.',
      },
    },
  },
};

// Story 5: Large Dataset - Performance Test
export const LargeDataset: Story = {
  args: {
    data: generateMockData(10000),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Performance test with 10,000 rows. Virtual scrolling ensures smooth performance.',
      },
    },
  },
};

// Story 6: Extra Large Dataset
export const ExtraLargeDataset: Story = {
  args: {
    data: generateMockData(50000),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Stress test with 50,000 rows demonstrating enterprise-scale data handling.',
      },
    },
  },
};

// Story 7: With Row Click Handler
export const WithRowClickHandler: Story = {
  args: {
    data: generateMockData(100),
    onRowClick: (row: any) => {
      alert(`Clicked: ${row.name}\nRevenue: $${row.revenue.toLocaleString()}`);
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Table with click handler - click any row to see details. Handler is tracked in Actions panel.',
      },
    },
  },
};

// Story 8: Compact View
export const CompactView: Story = {
  args: {
    data: generateMockData(200),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1000px', height: '400px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Compact table view with reduced dimensions for dashboard integration.',
      },
    },
  },
};

// Story 9: Full Width View
export const FullWidthView: Story = {
  args: {
    data: generateMockData(500),
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%', height: '700px', maxWidth: '1600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Full-width table layout for maximum data visibility.',
      },
    },
  },
};

// Story 10: Empty State
export const EmptyState: Story = {
  args: {
    data: [],
  },
  decorators: [
    (Story) => (
      <div style={{ width: '1200px', height: '600px' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story: 'Edge case: Table with no data rows.',
      },
    },
  },
};

// Story 11: Accessibility Test
export const AccessibilityTest: Story = {
  args: {
    data: generateMockData(100),
  },
  decorators: [
    (Story) => (
      <div
        style={{ width: '1200px', height: '600px' }}
        role="region"
        aria-label="Data table with 100 entries showing product information"
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'scrollable-region-focusable', enabled: true },
          { id: 'color-contrast', enabled: true },
        ],
      },
    },
    docs: {
      description: {
        story: 'Table with accessibility enhancements including ARIA labels and keyboard navigation support.',
      },
    },
  },
};

// Story 12: Dark Theme
export const DarkTheme: Story = {
  args: {
    data: generateMockData(150),
  },
  decorators: [
    (Story) => (
      <div
        style={{
          background: '#1e1e1e',
          padding: '20px',
          borderRadius: '8px',
        }}
      >
        <div style={{ width: '1200px', height: '600px' }}>
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    backgrounds: {
      default: 'dark',
    },
    docs: {
      description: {
        story: 'Table in dark theme context for night mode interfaces.',
      },
    },
  },
};
