// frontend/src/services/landing.service.js
import api from './api';

export const landingService = {
  // Get all landing page data
  getLandingData: async () => {
    try {
      const response = await api.get('/landing');
      return response;
    } catch (error) {
      throw error;
    }
  },

  // Get localities for specific city
  getCityLocalities: async (city) => {
    try {
      const response = await api.get(`/localities/${city}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};