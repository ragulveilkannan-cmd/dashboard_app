import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PieChart from './PieChart';
import type { ChartData } from '../../types';

describe('PieChart', () => {
  const mockData: ChartData[] = [
    { label: 'Segment A', value: 100 },
    { label: 'Segment B', value: 150 },
    { label: 'Segment C', value: 120 },
  ];

  it('renders chart with title', () => {
    render(<PieChart data={mockData} title="Test Pie Chart" />);
    
    expect(screen.getByText('Test Pie Chart')).toBeInTheDocument();
  });

  it('renders with default title when not provided', () => {
    render(<PieChart data={mockData} />);
    
    expect(screen.getByText('Pie Chart')).toBeInTheDocument();
  });

  it('renders SVG element', () => {
    const { container } = render(<PieChart data={mockData} />);
    
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('handles empty data gracefully', () => {
    const { container } = render(<PieChart data={[]} />);
    
    expect(container).toBeInTheDocument();
    expect(screen.getByText('Pie Chart')).toBeInTheDocument();
  });
});
