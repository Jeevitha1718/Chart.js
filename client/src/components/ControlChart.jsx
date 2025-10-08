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
  Legend
);

const ControlChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await chartService.getChartData('controlChart');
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

  if (loading) return <div className="loading">Loading Control Chart...</div>;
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
        text: 'Control Chart - Process Quality Monitoring',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: 'Measurement Value'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Sample Number'
        }
      }
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6
      }
    }
  };

  return (
    <div className="chart-container">
      <h2 className="chart-title">Control Chart</h2>
      <div className="chart-description">
        <p>This control chart monitors process quality with:</p>
        <ul>
          <li><strong>Data Points:</strong> Individual measurements</li>
          <li><strong>Center Line (CL):</strong> Process mean</li>
          <li><strong>Upper Control Limit (UCL):</strong> Mean + 3σ</li>
          <li><strong>Lower Control Limit (LCL):</strong> Mean - 3σ</li>
        </ul>
        <p>Points outside control limits or showing non-random patterns indicate process issues.</p>
      </div>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default ControlChart;
