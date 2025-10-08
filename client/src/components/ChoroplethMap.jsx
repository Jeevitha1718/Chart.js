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

const ChoroplethMap = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('choroplethMap');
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

  if (loading) return <div className="loading">Loading Choropleth Map...</div>;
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
        text: 'Choropleth Map - Population Density by Region',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Population Density (per sq km)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Regions'
        }
      }
    },
    elements: {
      bar: {
        borderRadius: 4,
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Choropleth Map</h2>
      <div className="chart-description">
        <p>This choropleth map visualization shows:</p>
        <ul>
          <li><strong>Geographic data</strong> represented by color intensity</li>
          <li><strong>Population density</strong> across different regions</li>
          <li><strong>Color-coded values</strong> where darker colors indicate higher values</li>
          <li><strong>Spatial patterns</strong> and regional variations in data</li>
        </ul>
        <p>Choropleth maps are ideal for displaying statistical data across geographic areas, making it easy to identify patterns and trends.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default ChoroplethMap;
