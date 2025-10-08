import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const chartService = {
  getChartData: async (chartType) => {
    try {
      const response = await api.get(`/charts/${chartType}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching ${chartType} data:`, error);
      throw error;
    }
  },

  getAvailableCharts: async () => {
    try {
      const response = await api.get('/charts');
      return response.data;
    } catch (error) {
      console.error('Error fetching available charts:', error);
      throw error;
    }
  },

  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
};

export default api;
