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

const GeoHeatmap = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('geoHeatmap');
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

  if (loading) return <div className="loading">Loading Geo Heatmap...</div>;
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
        text: 'Geo Heatmap - Temperature Distribution',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Temperature (°C)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Geographic Locations'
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
      <h2 className="chart-title">Geo Heatmap</h2>
      <div className="chart-description">
        <p>This geo heatmap displays:</p>
        <ul>
          <li><strong>Geographic temperature data</strong> with color intensity mapping</li>
          <li><strong>Heat distribution patterns</strong> across different locations</li>
          <li><strong>Color gradients</strong> from cool (blue) to hot (red)</li>
          <li><strong>Spatial correlation</strong> and geographic clustering</li>
        </ul>
        <p>Geo heatmaps are perfect for visualizing temperature, population density, or any spatially distributed data.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default GeoHeatmap;
