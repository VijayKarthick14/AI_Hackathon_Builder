import api from "../api/axios";

export const getHackathons = async () => {
  const response = await api.get("/hackathons/");
  return response.data;
};

export const getHackathon = async (id) => {
  const response = await api.get(`/hackathons/${id}`);
  return response.data;
};

export const createHackathon = async (data) => {
  const response = await api.post("/hackathons/", data);
  return response.data;
};

export const updateHackathon = async (id, data) => {
  const response = await api.put(`/hackathons/${id}`, data);
  return response.data;
};

export const deleteHackathon = async (id) => {
  const response = await api.delete(`/hackathons/${id}`);
  return response.data;
};
