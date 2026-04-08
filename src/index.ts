// Component exports
export { default as Dashboard } from './components/Dashboard/Dashboard';
export { default as VirtualizedTable } from './components/VirtualizedTable/VirtualizedTable';
export { default as LineChart } from './components/LineChart/LineChart';
export { default as BarChart } from './components/BarChart/BarChart';
export { default as PieChart } from './components/PieChart/PieChart';

// Type exports
export type { DataRow, ChartData, FilterOptions, DashboardMetrics } from './types';

// Utility exports
export { generateMockData, filterData } from './utils/dataGenerator';
export { 
  measurePerformance, 
  debounce, 
  throttle, 
  formatNumber, 
  formatCurrency, 
  formatDate,
  deepClone,
  generateId
} from './utils/helpers';
