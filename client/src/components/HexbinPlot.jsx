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

const HexbinPlot = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('hexbinPlot');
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

  if (loading) return <div className="loading">Loading Hexbin Plot...</div>;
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
        text: 'Hexbin Plot - Data Density Visualization',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Y-Axis Values'
        }
      },
      x: {
        title: {
          display: true,
          text: 'X-Axis Values'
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
      <h2 className="chart-title">Hexbin Plot</h2>
      <div className="chart-description">
        <p>This hexbin plot visualization shows:</p>
        <ul>
          <li><strong>Data density patterns</strong> in two-dimensional space</li>
          <li><strong>Hexagonal binning</strong> to reduce overplotting</li>
          <li><strong>Color intensity</strong> representing data point density</li>
          <li><strong>Large dataset visualization</strong> without performance issues</li>
        </ul>
        <p>Hexbin plots are excellent for visualizing the distribution of large datasets where individual points would overlap, making patterns clearly visible.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default HexbinPlot;
