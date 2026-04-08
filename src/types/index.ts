export interface DataRow {
  id: number;
  name: string;
  value: number;
  category: string;
  date: string;
  status: 'active' | 'inactive' | 'pending';
  revenue: number;
  growth: number;
}

export interface ChartData {
  label: string;
  value: number;
  category?: string;
  date?: string;
}

export interface FilterOptions {
  category?: string[];
  status?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  valueRange?: {
    min: number;
    max: number;
  };
}

export interface DashboardMetrics {
  totalRevenue: number;
  averageGrowth: number;
  activeCount: number;
  totalRecords: number;
}
