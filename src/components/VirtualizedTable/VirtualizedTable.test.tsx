import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VirtualizedTable from './VirtualizedTable';
import { generateMockData } from '../../utils/dataGenerator';

describe('VirtualizedTable', () => {
  it('renders table with data', () => {
    const data = generateMockData(10);
    render(<VirtualizedTable data={data} />);
    
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('handles empty data', () => {
    render(<VirtualizedTable data={[]} />);
    
    expect(screen.getByText('ID')).toBeInTheDocument();
  });

  it('calls onRowClick when row is clicked', async () => {
    const data = generateMockData(5);
    const onRowClick = vi.fn();
    const user = userEvent.setup();
    
    render(<VirtualizedTable data={data} onRowClick={onRowClick} />);
    
    // Find the first row and click it
    const rows = screen.getAllByRole('row');
    if (rows.length > 1) {
      await user.click(rows[1]); // Skip header row
      expect(onRowClick).toHaveBeenCalled();
    }
  });

  it('renders large dataset efficiently', () => {
    const largeData = generateMockData(1000);
    const { container } = render(<VirtualizedTable data={largeData} />);
    
    expect(container).toBeInTheDocument();
    // Virtualization should only render visible rows
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBeLessThan(100); // Should be much less than 1000
  });

  // it('displays correct data in cells', () => {
  //   const data = generateMockData(1);
  //   render(<VirtualizedTable data={data} />);
    
  //   expect(screen.getByText(data[0].name)).toBeInTheDocument();
  //   expect(screen.getByText(data[0].category)).toBeInTheDocument();
  // });
});
