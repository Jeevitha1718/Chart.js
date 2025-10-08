import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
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
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ParetoChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('paretoChart');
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

  if (loading) return <div className="loading">Loading Pareto Chart...</div>;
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
        text: 'Pareto Chart - Quality Issues Analysis',
      },
    },
    scales: {
      y: {
        type: 'linear',
        display: true,
        position: 'left',
        title: {
          display: true,
          text: 'Frequency'
        }
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        title: {
          display: true,
          text: 'Cumulative Percentage (%)'
        },
        grid: {
          drawOnChartArea: false,
        },
      },
      x: {
        title: {
          display: true,
          text: 'Issue Categories'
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
      <h2 className="chart-title">Pareto Chart</h2>
      <div className="chart-description">
        <p>This Pareto chart shows:</p>
        <ul>
          <li><strong>80/20 rule visualization</strong> - 80% of effects come from 20% of causes</li>
          <li><strong>Frequency bars</strong> showing the count of each category</li>
          <li><strong>Cumulative percentage line</strong> showing the running total</li>
          <li><strong>Priority identification</strong> for quality improvement efforts</li>
        </ul>
        <p>Pareto charts help identify the most significant factors in a dataset, making them valuable for quality control and process improvement.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default ParetoChart;
