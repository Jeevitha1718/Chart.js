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

const WaterfallChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('waterfallChart');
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

  if (loading) return <div className="loading">Loading Waterfall Chart...</div>;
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
        text: 'Waterfall Chart - Cash Flow Analysis',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Amount ($)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Cash Flow Items'
        }
      }
    },
    elements: {
      bar: {
        borderRadius: 0,
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Waterfall Chart</h2>
      <div className="chart-description">
        <p>This waterfall chart illustrates:</p>
        <ul>
          <li><strong>Sequential changes</strong> in values over time or categories</li>
          <li><strong>Positive and negative impacts</strong> on a cumulative total</li>
          <li><strong>Cash flow analysis</strong> showing inflows and outflows</li>
          <li><strong>Step-by-step progression</strong> from start to end value</li>
        </ul>
        <p>Waterfall charts are excellent for financial analysis, showing how an initial value is affected by a series of positive or negative changes.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default WaterfallChart;
