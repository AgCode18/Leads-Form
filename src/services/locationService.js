import axios from "axios";

const API_URL = "/api/locations";

// Get all locations
export const getLocations = async (search = "") => {
  const response = await axios.get(API_URL, {
    params: search ? { search } : {},
  });

  return response.data;
};

// Create location
export const createLocation = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

// Update location
export const updateLocation = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

// Delete location
export const deleteLocation = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
