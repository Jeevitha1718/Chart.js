# 📊 Chart Dashboard

A comprehensive chart visualization application featuring **10 different chart types** built with React + Vite frontend and Node.js backend.

## ✅ Chart Types Included

1. **Line Chart** - Sales data visualization
2. **Bar Chart** - Vote distribution
3. **Pie Chart** - Device usage statistics
4. **Doughnut Chart** - Browser usage analytics
5. **Radar Chart** - Activity levels comparison
6. **Polar Area Chart** - Color distribution
7. **Bubble Chart** - Multi-dimensional data points
8. **Scatter Chart** - Data correlation analysis
9. **Mixed Chart** - Combined Line + Bar visualization
10. **Horizontal Bar Chart** - Monthly sales data

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd "C:\Users\Jeevitha\Desktop\New folder (2)"
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Start both frontend and backend**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

### Alternative: Run separately

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## 🏗️ Project Structure

```
chart-dashboard/
├── client/                 # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Chart components (.jsx)
│   │   ├── services/       # API services
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── vite.config.js     # Vite configuration
│   └── package.json
├── server/                # Node.js backend
│   ├── index.js          # Express server
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Chart.js** - Charting library
- **react-chartjs-2** - React wrapper for Chart.js
- **Axios** - HTTP client
- **CSS3** - Styling with responsive design

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server

## 📱 Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Interactive Navigation** - Easy switching between chart types
- **Real-time Data** - Fetches data from backend API
- **Modern UI** - Clean, professional interface
- **Error Handling** - Graceful error states and loading indicators
- **Fast Development** - Vite for lightning-fast HMR

## 🔧 API Endpoints

- `GET /api/charts` - Get list of available chart types
- `GET /api/charts/:type` - Get data for specific chart type
- `GET /api/health` - Health check endpoint

## 🎨 Customization

Each chart component can be easily customized by:
- Modifying the data in `server/index.js`
- Updating chart options in individual components
- Changing colors and styling in CSS files

## 📊 Sample Data

The application includes realistic sample data for all chart types:
- Sales trends and metrics
- User engagement statistics
- Device and browser analytics
- Performance indicators

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning and development!

---

**Happy Charting! 📈📊**
"# Chart.js" 
