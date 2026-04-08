import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import LineChart from './LineChart';
import type { ChartData } from '../../types';

describe('LineChart', () => {
  const mockData: ChartData[] = [
    { label: 'Jan', value: 100 },
    { label: 'Feb', value: 150 },
    { label: 'Mar', value: 120 },
  ];

  it('renders chart with title', () => {
    render(<LineChart data={mockData} title="Test Chart" />);
    
    expect(screen.getByText('Test Chart')).toBeInTheDocument();
  });

  it('renders with default title when not provided', () => {
    render(<LineChart data={mockData} />);
    
    expect(screen.getByText('Line Chart')).toBeInTheDocument();
  });

  it('renders SVG element', () => {
    const { container } = render(<LineChart data={mockData} />);
    
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('handles empty data gracefully', () => {
    const { container } = render(<LineChart data={[]} />);
    
    expect(container).toBeInTheDocument();
    expect(screen.getByText('Line Chart')).toBeInTheDocument();
  });

  it('renders with custom color', () => {
    render(<LineChart data={mockData} color="#ff0000" />);
    
    expect(screen.getByText('Line Chart')).toBeInTheDocument();
  });
});
