import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { chartService } from '../services/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StackedBarChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('stackedBarChart');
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

  if (loading) return <div className="loading">Loading Stacked Bar Chart...</div>;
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
        text: 'Stacked Bar Chart - Sales by Category',
      },
    },
    scales: {
      x: {
        stacked: true,
        title: {
          display: true,
          text: 'Months'
        }
      },
      y: {
        stacked: true,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Sales Amount'
        }
      },
    },
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Stacked Bar Chart</h2>
      <div className="chart-description">
        <p>This stacked bar chart shows:</p>
        <ul>
          <li><strong>Multiple datasets</strong> stacked on top of each other</li>
          <li><strong>Total values</strong> represented by the full height of each bar</li>
          <li><strong>Proportional breakdown</strong> of different categories within each bar</li>
          <li><strong>Easy comparison</strong> of both individual and total values across categories</li>
        </ul>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default StackedBarChart;
