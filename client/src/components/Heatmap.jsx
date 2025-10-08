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

const Heatmap = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('heatmap');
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

  if (loading) return <div className="loading">Loading Heatmap...</div>;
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
        text: 'Heatmap - Correlation Matrix',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Variables'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Variables'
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
      <h2 className="chart-title">Heatmap (Matrix Form)</h2>
      <div className="chart-description">
        <p>This heatmap visualization shows:</p>
        <ul>
          <li><strong>Correlation matrix</strong> between different variables</li>
          <li><strong>Color-coded values</strong> where intensity represents magnitude</li>
          <li><strong>Pattern identification</strong> in large datasets</li>
          <li><strong>Relationship analysis</strong> between multiple dimensions</li>
        </ul>
        <p>Colors range from cool (low values) to warm (high values), making it easy to spot patterns and correlations.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default Heatmap;
