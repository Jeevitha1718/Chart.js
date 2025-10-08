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

const PyramidChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('pyramidChart');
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

  if (loading) return <div className="loading">Loading Pyramid Chart...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!chartData) return <div className="error">No data available</div>;

  const options = {
    responsive: true,
    indexAxis: 'y',
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Pyramid Chart - Population Distribution',
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Population (in millions)'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Age Groups'
        }
      },
    },
    elements: {
      bar: {
        borderRadius: 0,
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Pyramid Chart</h2>
      <div className="chart-description">
        <p>This pyramid chart illustrates:</p>
        <ul>
          <li><strong>Population distribution</strong> by age groups</li>
          <li><strong>Demographic structure</strong> with male and female populations</li>
          <li><strong>Pyramid shape</strong> showing typical population distribution patterns</li>
          <li><strong>Comparative analysis</strong> between different demographic segments</li>
        </ul>
        <p>The chart uses horizontal bars to create a pyramid-like visualization, commonly used in demographic studies.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default PyramidChart;
