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
  Filler,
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
  Legend,
  Filler
);

const DensityPlot = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('densityPlot');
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

  if (loading) return <div className="loading">Loading Density Plot...</div>;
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
        text: 'Density Plot / KDE Plot - Probability Distribution',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Density'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Value'
        }
      }
    },
    elements: {
      point: {
        radius: 0,
        hoverRadius: 3
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Density Plot / KDE Plot</h2>
      <div className="chart-description">
        <p>This density plot (Kernel Density Estimation) shows:</p>
        <ul>
          <li><strong>Probability distribution</strong> of continuous data</li>
          <li><strong>Smooth curves</strong> representing data density at each point</li>
          <li><strong>Multiple distributions</strong> for comparative analysis</li>
          <li><strong>Data shape insights</strong> including peaks, valleys, and skewness</li>
        </ul>
        <p>KDE plots are excellent for understanding the underlying distribution of your data, especially when you have continuous variables.</p>
      </div>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default DensityPlot;
