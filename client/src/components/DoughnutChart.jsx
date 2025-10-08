import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { chartService } from '../services/api';

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('doughnutChart');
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

  if (loading) return <div className="loading">Loading Doughnut Chart...</div>;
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
        text: 'Doughnut Chart - Browser Usage',
      },
    },
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Doughnut Chart</h2>
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default DoughnutChart;
