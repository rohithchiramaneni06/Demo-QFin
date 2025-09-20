import axios from 'axios';

// API base URL (from .env or fallback)
const FLASK_API_URL = 'http://localhost:5000/api';

// Axios instance
const flaskApi = axios.create({
  baseURL: FLASK_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token automatically
flaskApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const portfolioService = {
  /**
   * Fetch stock data (uses backend cache; refresh optional)
   * GET /portfolio/fetch-data
   */
  fetchStockData: (refresh = false) =>
    flaskApi.get('/portfolio/fetch-data', { params: { refresh } }),

  /**
   * Optimize portfolio using quantum method
   * POST /portfolio/optimize
   */
  optimizePortfolio: (risk, amount, time, num_assets) =>
    flaskApi.post('/portfolio/optimize', {
      risk,
      amount,
      time,
      num_assets
    }),

    
  /**
   * Optimize portfolio using classical method
   * POST /portfolio/classical
   */
  optimizeClassicalPortfolio: (risk, amount, time, num_assets) =>
    flaskApi.post('/portfolio/classical', {
      risk,
      amount,
      time,
      num_assets
    }),
  
  /**
   * Compare quantum and classical portfolio optimization
   * POST /portfolio/comparison
   */
  comparePortfolios: (risk, amount, time, num_assets) =>
    flaskApi.post('/portfolio/comparison', {
      risk,
      amount,
      time,
      num_assets
    }),

  /**
   * Get stock info
   * POST /portfolio/info
   */
  getStockInfo: (tickers) =>
    flaskApi.post('/portfolio/info', { tickers }),

  /**
   * Simulate portfolio
   * POST /portfolio/monte-carlo
   */
  simulatePortfolio: (risk, amount, time, num_assets) =>
    flaskApi.post('/portfolio/monte-carlo', {
      risk,
      amount,
      time,
      num_assets
    }),
    /**
     * Get table data
     * POST /portfolio/table-data
     */
    getTableData: (weights, amount, time) =>
      flaskApi.post('/portfolio/table-data', {
        weights,
        amount,
        time
      }),
};

export { flaskApi };
