const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample data for different chart types
const sampleData = {
  lineChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3, 5, 2, 3],
      borderColor: 'rgb(75, 192, 192)',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      tension: 0.1
    }]
  },
  barChart: {
    labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
    datasets: [{
      label: 'Votes',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 205, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 205, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 1
    }]
  },
  pieChart: {
    labels: ['Desktop', 'Mobile', 'Tablet'],
    datasets: [{
      data: [300, 50, 100],
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56'
      ],
      hoverBackgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56'
      ]
    }]
  },
  doughnutChart: {
    labels: ['Chrome', 'Firefox', 'Safari', 'Edge', 'Other'],
    datasets: [{
      data: [45, 25, 15, 10, 5],
      backgroundColor: [
        '#FF6384',
        '#36A2EB',
        '#FFCE56',
        '#4BC0C0',
        '#9966FF'
      ]
    }]
  },
  radarChart: {
    labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
    datasets: [{
      label: 'My First Dataset',
      data: [65, 59, 90, 81, 56, 55, 40],
      fill: true,
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      borderColor: 'rgb(255, 99, 132)',
      pointBackgroundColor: 'rgb(255, 99, 132)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgb(255, 99, 132)'
    }]
  },
  polarAreaChart: {
    labels: ['Red', 'Green', 'Yellow', 'Grey', 'Blue'],
    datasets: [{
      data: [11, 16, 7, 3, 14],
      backgroundColor: [
        '#FF6384',
        '#4BC0C0',
        '#FFCE56',
        '#E7E9ED',
        '#36A2EB'
      ]
    }]
  },
  bubbleChart: {
    datasets: [{
      label: 'First Dataset',
      data: [
        { x: 20, y: 30, r: 15 },
        { x: 40, y: 10, r: 10 },
        { x: 30, y: 20, r: 20 },
        { x: 50, y: 40, r: 25 },
        { x: 60, y: 30, r: 12 }
      ],
      backgroundColor: 'rgb(255, 99, 132)'
    }]
  },
  scatterChart: {
    datasets: [{
      label: 'Scatter Dataset',
      data: [
        { x: -10, y: 0 },
        { x: 0, y: 10 },
        { x: 10, y: 5 },
        { x: 0.5, y: 5.5 }
      ],
      backgroundColor: 'rgb(255, 99, 132)'
    }]
  },
  mixedChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        type: 'line',
        label: 'Revenue',
        data: [12, 19, 3, 5, 2, 3],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      },
      {
        type: 'bar',
        label: 'Expenses',
        data: [2, 3, 20, 5, 1, 4],
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
      }
    ]
  },
  horizontalBarChart: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June'],
    datasets: [{
      label: 'Sales',
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 205, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 205, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 1
    }]
  },
  controlChart: {
    labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'],
    datasets: [
      {
        label: 'Data Points',
        data: [10.2, 9.8, 10.5, 9.9, 10.1, 10.3, 9.7, 10.4, 10.0, 9.6, 10.2, 9.8, 10.1, 9.9, 10.3, 9.7, 10.0, 10.2, 9.8, 10.1],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        pointBackgroundColor: 'rgb(75, 192, 192)',
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 6,
        tension: 0.1
      },
      {
        label: 'Center Line (CL)',
        data: Array(20).fill(10.0),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false
      },
      {
        label: 'Upper Control Limit (UCL)',
        data: Array(20).fill(10.6),
        borderColor: 'rgb(255, 159, 64)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [10, 5],
        pointRadius: 0,
        fill: false
      },
      {
        label: 'Lower Control Limit (LCL)',
        data: Array(20).fill(9.4),
        borderColor: 'rgb(255, 159, 64)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [10, 5],
        pointRadius: 0,
        fill: false
      }
    ]
  },
  stackedBarChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Electronics',
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: 'rgba(255, 99, 132, 0.8)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
      },
      {
        label: 'Clothing',
        data: [2, 3, 20, 5, 1, 4],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      },
      {
        label: 'Books',
        data: [3, 10, 13, 15, 22, 30],
        backgroundColor: 'rgba(255, 205, 86, 0.8)',
        borderColor: 'rgba(255, 205, 86, 1)',
        borderWidth: 1
      },
      {
        label: 'Home & Garden',
        data: [5, 8, 12, 8, 15, 10],
        backgroundColor: 'rgba(75, 192, 192, 0.8)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }
    ]
  },
  areaChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Revenue',
        data: [65, 59, 80, 81, 56, 55, 40, 45, 60, 70, 85, 90],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.3)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Profit',
        data: [28, 48, 40, 19, 86, 27, 90, 35, 50, 40, 65, 70],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.3)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Expenses',
        data: [37, 11, 40, 62, -30, 28, -50, 10, 10, 30, 20, 20],
        borderColor: 'rgb(255, 205, 86)',
        backgroundColor: 'rgba(255, 205, 86, 0.3)',
        fill: true,
        tension: 0.4
      }
    ]
  },
  pyramidChart: {
    labels: ['0-4', '5-9', '10-14', '15-19', '20-24', '25-29', '30-34', '35-39', '40-44', '45-49', '50-54', '55-59', '60-64', '65-69', '70-74', '75-79', '80+'],
    datasets: [
      {
        label: 'Male',
        data: [8.5, 8.2, 7.8, 7.2, 6.8, 6.5, 6.2, 5.8, 5.5, 5.2, 4.8, 4.2, 3.8, 3.2, 2.8, 2.2, 1.8],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      },
      {
        label: 'Female',
        data: [-8.2, -7.9, -7.5, -7.0, -6.6, -6.3, -6.0, -5.6, -5.3, -5.0, -4.6, -4.0, -3.6, -3.0, -2.6, -2.0, -1.6],
        backgroundColor: 'rgba(255, 99, 132, 0.8)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1
      }
    ]
  },
  boxPlot: {
    labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024'],
    datasets: [
      {
        label: 'Sales Distribution',
        data: [45, 52, 38, 61, 48],
        backgroundColor: [
          'rgba(255, 99, 132, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 205, 86, 0.8)',
          'rgba(75, 192, 192, 0.8)',
          'rgba(153, 102, 255, 0.8)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 205, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)'
        ],
        borderWidth: 1
      }
    ]
  },
  histogram: {
    labels: ['0-10', '10-20', '20-30', '30-40', '40-50', '50-60', '60-70', '70-80', '80-90', '90-100'],
    datasets: [
      {
        label: 'Frequency',
        data: [5, 12, 18, 25, 22, 15, 8, 4, 2, 1],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }
    ]
  },
  heatmap: {
    labels: ['A', 'B', 'C', 'D', 'E'],
    datasets: [
      {
        label: 'Correlation Matrix',
        data: [1.0, 0.8, 0.6, 0.4, 0.2, 0.8, 1.0, 0.7, 0.5, 0.3, 0.6, 0.7, 1.0, 0.8, 0.4, 0.4, 0.5, 0.8, 1.0, 0.6, 0.2, 0.3, 0.4, 0.6, 1.0],
        backgroundColor: [
          'rgba(255, 0, 0, 0.8)', 'rgba(255, 64, 0, 0.8)', 'rgba(255, 128, 0, 0.8)', 'rgba(255, 192, 0, 0.8)', 'rgba(255, 255, 0, 0.8)',
          'rgba(255, 64, 0, 0.8)', 'rgba(255, 0, 0, 0.8)', 'rgba(255, 96, 0, 0.8)', 'rgba(255, 160, 0, 0.8)', 'rgba(255, 224, 0, 0.8)',
          'rgba(255, 128, 0, 0.8)', 'rgba(255, 96, 0, 0.8)', 'rgba(255, 0, 0, 0.8)', 'rgba(255, 64, 0, 0.8)', 'rgba(255, 192, 0, 0.8)',
          'rgba(255, 192, 0, 0.8)', 'rgba(255, 160, 0, 0.8)', 'rgba(255, 64, 0, 0.8)', 'rgba(255, 0, 0, 0.8)', 'rgba(255, 128, 0, 0.8)',
          'rgba(255, 255, 0, 0.8)', 'rgba(255, 224, 0, 0.8)', 'rgba(255, 192, 0, 0.8)', 'rgba(255, 128, 0, 0.8)', 'rgba(255, 0, 0, 0.8)'
        ],
        borderColor: [
          'rgba(255, 0, 0, 1)', 'rgba(255, 64, 0, 1)', 'rgba(255, 128, 0, 1)', 'rgba(255, 192, 0, 1)', 'rgba(255, 255, 0, 1)',
          'rgba(255, 64, 0, 1)', 'rgba(255, 0, 0, 1)', 'rgba(255, 96, 0, 1)', 'rgba(255, 160, 0, 1)', 'rgba(255, 224, 0, 1)',
          'rgba(255, 128, 0, 1)', 'rgba(255, 96, 0, 1)', 'rgba(255, 0, 0, 1)', 'rgba(255, 64, 0, 1)', 'rgba(255, 192, 0, 1)',
          'rgba(255, 192, 0, 1)', 'rgba(255, 160, 0, 1)', 'rgba(255, 64, 0, 1)', 'rgba(255, 0, 0, 1)', 'rgba(255, 128, 0, 1)',
          'rgba(255, 255, 0, 1)', 'rgba(255, 224, 0, 1)', 'rgba(255, 192, 0, 1)', 'rgba(255, 128, 0, 1)', 'rgba(255, 0, 0, 1)'
        ],
        borderWidth: 1
      }
    ]
  },
  densityPlot: {
    labels: [-3, -2.5, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3],
    datasets: [
      {
        label: 'Normal Distribution',
        data: [0.01, 0.02, 0.05, 0.13, 0.24, 0.35, 0.40, 0.35, 0.24, 0.13, 0.05, 0.02, 0.01],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.3)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Skewed Distribution',
        data: [0.05, 0.08, 0.12, 0.18, 0.25, 0.32, 0.35, 0.30, 0.22, 0.15, 0.08, 0.04, 0.02],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.3)',
        fill: true,
        tension: 0.4
      }
    ]
  },
  choroplethMap: {
    labels: ['North America', 'Europe', 'Asia', 'South America', 'Africa', 'Oceania'],
    datasets: [
      {
        label: 'Population Density',
        data: [35, 72, 150, 25, 45, 5],
        backgroundColor: [
          'rgba(255, 255, 255, 0.8)',
          'rgba(255, 200, 200, 0.8)',
          'rgba(255, 150, 150, 0.8)',
          'rgba(255, 100, 100, 0.8)',
          'rgba(255, 50, 50, 0.8)',
          'rgba(255, 0, 0, 0.8)'
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(255, 200, 200, 1)',
          'rgba(255, 150, 150, 1)',
          'rgba(255, 100, 100, 1)',
          'rgba(255, 50, 50, 1)',
          'rgba(255, 0, 0, 1)'
        ],
        borderWidth: 1
      }
    ]
  },
  geoHeatmap: {
    labels: ['New York', 'London', 'Tokyo', 'Sydney', 'Dubai', 'Moscow', 'São Paulo', 'Mumbai'],
    datasets: [
      {
        label: 'Temperature',
        data: [15, 8, 12, 22, 28, -5, 25, 30],
        backgroundColor: [
          'rgba(0, 0, 255, 0.8)',
          'rgba(0, 100, 255, 0.8)',
          'rgba(0, 150, 255, 0.8)',
          'rgba(100, 200, 255, 0.8)',
          'rgba(255, 200, 100, 0.8)',
          'rgba(255, 100, 0, 0.8)',
          'rgba(255, 150, 0, 0.8)',
          'rgba(255, 0, 0, 0.8)'
        ],
        borderColor: [
          'rgba(0, 0, 255, 1)',
          'rgba(0, 100, 255, 1)',
          'rgba(0, 150, 255, 1)',
          'rgba(100, 200, 255, 1)',
          'rgba(255, 200, 100, 1)',
          'rgba(255, 100, 0, 1)',
          'rgba(255, 150, 0, 1)',
          'rgba(255, 0, 0, 1)'
        ],
        borderWidth: 1
      }
    ]
  },
  waterfallChart: {
    labels: ['Starting Balance', 'Revenue', 'Expenses', 'Investments', 'Taxes', 'Ending Balance'],
    datasets: [
      {
        label: 'Cash Flow',
        data: [10000, 15000, -8000, -2000, -3000, 12000],
        backgroundColor: [
          'rgba(75, 192, 192, 0.8)',
          'rgba(54, 162, 235, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(255, 99, 132, 0.8)',
          'rgba(75, 192, 192, 0.8)'
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(75, 192, 192, 1)'
        ],
        borderWidth: 1
      }
    ]
  },
  paretoChart: {
    labels: ['Defect A', 'Defect B', 'Defect C', 'Defect D', 'Defect E', 'Others'],
    datasets: [
      {
        label: 'Frequency',
        data: [45, 30, 20, 15, 10, 5],
        backgroundColor: 'rgba(54, 162, 235, 0.8)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
        yAxisID: 'y'
      },
      {
        label: 'Cumulative %',
        data: [30, 50, 63, 73, 80, 83],
        type: 'line',
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderWidth: 2,
        fill: false,
        yAxisID: 'y1'
      }
    ]
  },
  multiSeriesLineChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'North Region',
        data: [12, 19, 3, 5, 2, 3, 8, 12, 15, 18, 20, 22],
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.1
      },
      {
        label: 'South Region',
        data: [8, 15, 12, 18, 25, 30, 28, 32, 35, 38, 40, 42],
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        tension: 0.1
      },
      {
        label: 'East Region',
        data: [15, 12, 8, 15, 20, 18, 22, 25, 28, 30, 32, 35],
        borderColor: 'rgb(255, 205, 86)',
        backgroundColor: 'rgba(255, 205, 86, 0.2)',
        tension: 0.1
      },
      {
        label: 'West Region',
        data: [10, 14, 18, 22, 16, 20, 24, 28, 32, 36, 40, 44],
        borderColor: 'rgb(153, 102, 255)',
        backgroundColor: 'rgba(153, 102, 255, 0.2)',
        tension: 0.1
      }
    ]
  },
  hexbinPlot: {
    labels: ['Bin 1', 'Bin 2', 'Bin 3', 'Bin 4', 'Bin 5', 'Bin 6', 'Bin 7', 'Bin 8', 'Bin 9', 'Bin 10'],
    datasets: [
      {
        label: 'Data Density',
        data: [5, 12, 8, 15, 22, 18, 25, 30, 28, 35],
        backgroundColor: [
          'rgba(255, 255, 255, 0.8)',
          'rgba(255, 240, 240, 0.8)',
          'rgba(255, 220, 220, 0.8)',
          'rgba(255, 200, 200, 0.8)',
          'rgba(255, 180, 180, 0.8)',
          'rgba(255, 160, 160, 0.8)',
          'rgba(255, 140, 140, 0.8)',
          'rgba(255, 120, 120, 0.8)',
          'rgba(255, 100, 100, 0.8)',
          'rgba(255, 80, 80, 0.8)'
        ],
        borderColor: [
          'rgba(255, 255, 255, 1)',
          'rgba(255, 240, 240, 1)',
          'rgba(255, 220, 220, 1)',
          'rgba(255, 200, 200, 1)',
          'rgba(255, 180, 180, 1)',
          'rgba(255, 160, 160, 1)',
          'rgba(255, 140, 140, 1)',
          'rgba(255, 120, 120, 1)',
          'rgba(255, 100, 100, 1)',
          'rgba(255, 80, 80, 1)'
        ],
        borderWidth: 1
      }
    ]
  }
};

// Routes
app.get('/api/charts/:type', (req, res) => {
  const { type } = req.params;
  const data = sampleData[type];
  
  if (!data) {
    return res.status(404).json({ error: 'Chart type not found' });
  }
  
  res.json(data);
});

app.get('/api/charts', (req, res) => {
  res.json(Object.keys(sampleData));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Chart Dashboard API is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});
