import axios from 'axios';

// Base URL - Change this in production
const STATIC_BASE_URL = process.env.REACT_APP_STATIC_URL || 'http://localhost:5000/static';

const handel = axios.create({
  baseURL: STATIC_BASE_URL,
  timeout: 10000 // 10 seconds
});

handel.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default handel;