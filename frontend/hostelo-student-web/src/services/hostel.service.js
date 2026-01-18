// frontend/src/services/hostel.service.js
import api from './api';

export const hostelService = {
  // Get all hostels with filters
  getHostels: async (filters = {}) => {
    try {
      const response = await api.get('/hostels', { params: filters });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get single hostel by ID
  getHostelById: async (id) => {
    try {
      const response = await api.get(`/hostels/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Search hostels
  searchHostels: async (query) => {
    try {
      const response = await api.get('/hostels/search', { 
        params: { q: query } 
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};