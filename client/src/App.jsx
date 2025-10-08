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
import ControlChart from './components/ControlChart';
import StackedBarChart from './components/StackedBarChart';
import AreaChart from './components/AreaChart';
import PyramidChart from './components/PyramidChart';
import BoxPlot from './components/BoxPlot';
import Histogram from './components/Histogram';
import Heatmap from './components/Heatmap';
import DensityPlot from './components/DensityPlot';
import ChoroplethMap from './components/ChoroplethMap';
import GeoHeatmap from './components/GeoHeatmap';
import WaterfallChart from './components/WaterfallChart';
import ParetoChart from './components/ParetoChart';
import MultiSeriesLineChart from './components/MultiSeriesLineChart';
import HexbinPlot from './components/HexbinPlot';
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
    { key: 'controlChart', label: 'Control Chart', component: ControlChart },
    { key: 'stackedBarChart', label: 'Stacked Bar Chart', component: StackedBarChart },
    { key: 'areaChart', label: 'Area Chart', component: AreaChart },
    { key: 'pyramidChart', label: 'Pyramid Chart', component: PyramidChart },
    { key: 'boxPlot', label: 'Box Plot', component: BoxPlot },
    { key: 'histogram', label: 'Histogram', component: Histogram },
    { key: 'heatmap', label: 'Heatmap', component: Heatmap },
    { key: 'densityPlot', label: 'Density Plot', component: DensityPlot },
    { key: 'choroplethMap', label: 'Choropleth Map', component: ChoroplethMap },
    { key: 'geoHeatmap', label: 'Geo Heatmap', component: GeoHeatmap },
    { key: 'waterfallChart', label: 'Waterfall Chart', component: WaterfallChart },
    { key: 'paretoChart', label: 'Pareto Chart', component: ParetoChart },
    { key: 'multiSeriesLineChart', label: 'Multi-Series Line Chart', component: MultiSeriesLineChart },
    { key: 'hexbinPlot', label: 'Hexbin Plot', component: HexbinPlot },
  ];

  const ActiveComponent = chartTypes.find(chart => chart.key === activeChart)?.component;

  return (
    <div className="App">
      <header className="App-header">
        <h1>📊 Chart Dashboard</h1>
        <p>Comprehensive visualization with 24 different chart types</p>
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
