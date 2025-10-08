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

const BoxPlot = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('boxPlot');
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

  if (loading) return <div className="loading">Loading Box Plot...</div>;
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
        text: 'Box Plot - Statistical Distribution Analysis',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Values'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Categories'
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
      <h2 className="chart-title">Box Plot</h2>
      <div className="chart-description">
        <p>This box plot visualization shows:</p>
        <ul>
          <li><strong>Statistical distribution</strong> of data across different categories</li>
          <li><strong>Quartiles and outliers</strong> for comprehensive data analysis</li>
          <li><strong>Median values</strong> and data spread patterns</li>
          <li><strong>Comparative analysis</strong> between different groups or time periods</li>
        </ul>
        <p>Each bar represents the distribution of values, showing minimum, Q1, median, Q3, and maximum values.</p>
      </div>
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default BoxPlot;
