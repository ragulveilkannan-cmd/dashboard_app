import React, { useState, useMemo, useCallback } from 'react';
import VirtualizedTable from '../VirtualizedTable/VirtualizedTable';
import LineChart from '../LineChart/LineChart';
import BarChart from '../BarChart/BarChart';
import PieChart from '../PieChart/PieChart';
import type { DataRow, ChartData, FilterOptions, DashboardMetrics } from '../../types';
import { generateMockData, filterData } from '../../utils/dataGenerator';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [data] = useState<DataRow[]>(() => {
    const generatedData = generateMockData(100000);
    return generatedData;
  });
  const [filters, setFilters] = useState<FilterOptions>({});
  const [isLoading, setIsLoading] = useState(false);
  const [valueMin, setValueMin] = useState('');
  const [valueMax, setValueMax] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredData = useMemo(() => {
    setIsLoading(true);
    const result = filterData(data, filters);
    setTimeout(() => setIsLoading(false), 100);
    return result;
  }, [data, filters]);

  const metrics = useMemo<DashboardMetrics>(() => {
    const totalRevenue = filteredData.reduce((sum , row) => sum + row.revenue, 0);
    const averageGrowth = filteredData.length > 0 
      ? filteredData.reduce((sum, row) => sum + Number(row.growth), 0) / filteredData.length
      : 0;

    const activeCount = filteredData.filter(row => row.status === 'active').length;

    return {
      totalRevenue,
      averageGrowth,
      activeCount,
      totalRecords: filteredData.length,
    };
  }, [filteredData]);

  const chartData = useMemo(() => {
    // Aggregate data by category for charts
    const categoryMap = new Map<string, number>();
    filteredData.forEach(row => {
      categoryMap.set(row.category, (categoryMap.get(row.category) || 0) + row.value);
    });

    return Array.from(categoryMap.entries()).map(([label, value]) => ({
      label,
      value,
    }));
  }, [filteredData]);

  const timeSeriesData = useMemo<ChartData[]>(() => {
    // Aggregate data by month for time series
    const monthMap = new Map<string, number>();
    filteredData.forEach(row => {
      const month = row.date.substring(0, 7); // YYYY-MM
      monthMap.set(month, (monthMap.get(month) || 0) + row.revenue);
    });

    return Array.from(monthMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-12) // Last 12 months
      .map(([label, value]) => ({
        label,
        value,
      }));
  }, [filteredData]);

  const statusData = useMemo<ChartData[]>(() => {
    const statusMap = new Map<string, number>();
    filteredData.forEach(row => {
      statusMap.set(row.status, (statusMap.get(row.status) || 0) + 1);
    });

    return Array.from(statusMap.entries()).map(([label, value]) => ({
      label,
      value,
    }));
  }, [filteredData]);

  const applyFilters = useCallback(() => {
    const newFilters: FilterOptions = {};

    if (categoryFilter) {
      newFilters.category = [categoryFilter];
    }

    if (statusFilter) {
      newFilters.status = [statusFilter];
    }

    if (valueMin || valueMax) {
      newFilters.valueRange = {
        min: valueMin ? parseInt(valueMin) : 0,
        max: valueMax ? parseInt(valueMax) : Number.MAX_SAFE_INTEGER,
      };
    }

    setFilters(newFilters);
  }, [categoryFilter, statusFilter, valueMin, valueMax]);

  const resetFilters = useCallback(() => {
    setFilters({});
    setCategoryFilter('');
    setStatusFilter('');
    setValueMin('');
    setValueMax('');
  }, []);

  const handleRowClick = useCallback((row: DataRow) => {
    alert(`Clicked row: ${row.name}\nRevenue: $${row.revenue.toLocaleString()}`);
  }, []);

  return (
    <div className="dashboardContainer">
      <div className={`loadingOverlay ${isLoading ? 'loadingOverlayShow' : ''}`}>
        <div className="spinner" />
      </div>

      <header className="header">
        <h1 className="title">Performance Dashboard</h1>
        <p className="subtitle">Real-time analytics with 100,000+ data points</p>
      </header>

      <div className="metricsGrid">
        <div className="metricCard">
          <div className="metricLabel">Total Revenue</div>
          <div className="metricValue">${(metrics.totalRevenue / 1000000).toFixed(2)}M</div>
        </div>
        <div className="metricCard">
          <div className="metricLabel">Average Growth</div>
          <div className="metricValue" style={{ color: metrics.averageGrowth >= 0 ? '#4caf50' : '#f44336' }}>
            {metrics.averageGrowth >= 0 ? '+' : ''}{metrics.averageGrowth.toFixed(2)}%
          </div>
        </div>
        <div className="metricCard">
          <div className="metricLabel">Active Records</div>
          <div className="metricValue">{metrics.activeCount.toLocaleString()}</div>
        </div>
        <div className="metricCard">
          <div className="metricLabel">Total Records</div>
          <div className="metricValue">{metrics.totalRecords.toLocaleString()}</div>
        </div>
      </div>

      <div className="filterSection">
        <h2 className="filterTitle">Filters</h2>
        <div className="filterGrid">
          <div className="filterGroup">
            <label className="filterLabel">Category</label>
            <select className="filterSelect" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Food">Food</option>
              <option value="Books">Books</option>
              <option value="Toys">Toys</option>
              <option value="Sports">Sports</option>
              <option value="Home">Home</option>
              <option value="Beauty">Beauty</option>
            </select>
          </div>
          <div className="filterGroup">
            <label className="filterLabel">Status</label>
            <select className="filterSelect" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
          <div className="filterGroup">
            <label className="filterLabel">Min Value</label>
            <input
              className="filterInput"
              type="number"
              placeholder="0"
              value={valueMin}
              onChange={(e) => setValueMin(e.target.value)}
            />
          </div>
          <div className="filterGroup">
            <label className="filterLabel">Max Value</label>
            <input
              className="filterInput"
              type="number"
              placeholder="10000"
              value={valueMax}
              onChange={(e) => setValueMax(e.target.value)}
            />
          </div>
        </div>
        <div className="buttonGroup">
          <button className="button" onClick={applyFilters}>Apply Filters</button>
          <button className="button" onClick={resetFilters} style={{ background: '#757575' }}>Reset</button>
        </div>
      </div>

      <div className="chartsGrid">
        <div className="chartWrapper">
          <LineChart data={timeSeriesData} title="Revenue Trend (Last 12 Months)" />
        </div>
        <div className="chartWrapper">
          <BarChart data={chartData} title="Revenue by Category" />
        </div>
        <div className="chartWrapper">
          <PieChart data={statusData} title="Status Distribution" />
        </div>
      </div>

      <div className="tableWrapper">
        <h2 className="tableTitle">Data Table ({filteredData.length.toLocaleString()} records)</h2>
        <VirtualizedTable data={filteredData} onRowClick={handleRowClick} />
      </div>
    </div>
  );
};

export default Dashboard;
