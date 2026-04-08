import type { DataRow } from '../types';

const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Toys', 'Sports', 'Home', 'Beauty'];
const statuses: DataRow['status'][] = ['active', 'inactive', 'pending'];
const names = [
  'Product Alpha', 'Product Beta', 'Product Gamma', 'Product Delta', 'Product Epsilon',
  'Product Zeta', 'Product Eta', 'Product Theta', 'Product Iota', 'Product Kappa'
];

export const generateMockData = (count: number = 100000): DataRow[] => {
  const data: DataRow[] = [];
  const startDate = new Date('2023-01-01');
  
  for (let i = 0; i < count; i++) {
    const randomDate = new Date(startDate.getTime() + Math.random() * (Date.now() - startDate.getTime()));
    
    data.push({
      id: i + 1,
      name: `${names[Math.floor(Math.random() * names.length)]} ${i + 1}`,
      value: Math.floor(Math.random() * 10000) + 100,
      category: categories[Math.floor(Math.random() * categories.length)],
      date: randomDate.toISOString().split('T')[0],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      revenue: Math.floor(Math.random() * 100000) + 1000,
      growth: (Math.random() * 200 - 100).toFixed(2) as unknown as number,
    });
  }
  
  return data;
};

export const filterData = (data: DataRow[], filters: any): DataRow[] => {
  return data.filter(row => {
    if (filters.category && filters.category.length > 0 && !filters.category.includes(row.category)) {
      return false;
    }
    if (filters.status && filters.status.length > 0 && !filters.status.includes(row.status)) {
      return false;
    }
    if (filters.dateRange) {
      const rowDate = new Date(row.date);
      if (filters.dateRange.start && rowDate < new Date(filters.dateRange.start)) return false;
      if (filters.dateRange.end && rowDate > new Date(filters.dateRange.end)) return false;
    }
    if (filters.valueRange) {
      if (filters.valueRange.min && row.value < filters.valueRange.min) return false;
      if (filters.valueRange.max && row.value > filters.valueRange.max) return false;
    }
    return true;
  });
};
