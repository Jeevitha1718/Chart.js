import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { chartService } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MultiSeriesLineChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('multiSeriesLineChart');
        setChartData(data);
        setError(null);
      } catch (err) {
        setError('Failed to load chart data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading Multi-Series Line Chart...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!chartData) return <div className="error">No data available</div>;

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Multi-Series Line Chart - Sales Performance by Region',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Sales Revenue ($)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Months'
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Multi-Series Line Chart</h2>
      <div className="chart-description">
        <p>This multi-series line chart displays:</p>
        <ul>
          <li><strong>Multiple data series</strong> on the same chart for comparison</li>
          <li><strong>Regional sales performance</strong> across different time periods</li>
          <li><strong>Trend analysis</strong> for each series independently</li>
          <li><strong>Comparative insights</strong> between different categories</li>
        </ul>
        <p>Multi-series line charts are perfect for comparing trends across multiple categories, regions, or products over time.</p>
      </div>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default MultiSeriesLineChart;
