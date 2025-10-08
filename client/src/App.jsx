import React, { useState } from 'react';
import LineChart from './components/LineChart';
import BarChart from './components/BarChart';
import PieChart from './components/PieChart';
import DoughnutChart from './components/DoughnutChart';
import RadarChart from './components/RadarChart';
import PolarAreaChart from './components/PolarAreaChart';
import BubbleChart from './components/BubbleChart';
import ScatterChart from './components/ScatterChart';
import MixedChart from './components/MixedChart';
import HorizontalBarChart from './components/HorizontalBarChart';
import './App.css';

const App = () => {
  const [activeChart, setActiveChart] = useState('lineChart');

  const chartTypes = [
    { key: 'lineChart', label: 'Line Chart', component: LineChart },
    { key: 'barChart', label: 'Bar Chart', component: BarChart },
    { key: 'pieChart', label: 'Pie Chart', component: PieChart },
    { key: 'doughnutChart', label: 'Doughnut Chart', component: DoughnutChart },
    { key: 'radarChart', label: 'Radar Chart', component: RadarChart },
    { key: 'polarAreaChart', label: 'Polar Area Chart', component: PolarAreaChart },
    { key: 'bubbleChart', label: 'Bubble Chart', component: BubbleChart },
    { key: 'scatterChart', label: 'Scatter Chart', component: ScatterChart },
    { key: 'mixedChart', label: 'Mixed Chart', component: MixedChart },
    { key: 'horizontalBarChart', label: 'Horizontal Bar Chart', component: HorizontalBarChart },
  ];

  const ActiveComponent = chartTypes.find(chart => chart.key === activeChart)?.component;

  return (
    <div className="App">
      <header className="App-header">
        <h1>📊 Chart Dashboard</h1>
        <p>Comprehensive visualization with 10 different chart types</p>
      </header>

      <div className="container">
        <nav className="navigation">
          {chartTypes.map((chart) => (
            <button
              key={chart.key}
              className={`nav-button ${activeChart === chart.key ? 'active' : ''}`}
              onClick={() => setActiveChart(chart.key)}
            >
              {chart.label}
            </button>
          ))}
        </nav>

        <main>
          {ActiveComponent && <ActiveComponent />}
        </main>
      </div>
    </div>
  );
};

export default App;
