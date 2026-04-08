import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BarChart from './BarChart';
import type { ChartData } from '../../types';

describe('BarChart', () => {
  const mockData: ChartData[] = [
    { label: 'Category A', value: 100 },
    { label: 'Category B', value: 150 },
    { label: 'Category C', value: 120 },
  ];

  it('renders chart with title', () => {
    render(<BarChart data={mockData} title="Test Bar Chart" />);
    
    expect(screen.getByText('Test Bar Chart')).toBeInTheDocument();
  });

  it('renders with default title when not provided', () => {
    render(<BarChart data={mockData} />);
    
    expect(screen.getByText('Bar Chart')).toBeInTheDocument();
  });

  it('renders SVG element', () => {
    const { container } = render(<BarChart data={mockData} />);
    
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('handles empty data gracefully', () => {
    const { container } = render(<BarChart data={[]} />);
    
    expect(container).toBeInTheDocument();
    expect(screen.getByText('Bar Chart')).toBeInTheDocument();
  });
});
