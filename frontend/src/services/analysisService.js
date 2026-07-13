import api from "../api/axios";

export const getAnalyses = async () => {
  const response = await api.get("/analysis/");
  return response.data;
};

export const getAnalysis = async (id) => {
  const response = await api.get(`/analysis/${id}`);
  return response.data;
};

export const getAnalysesByHackathon = async (hackathonId) => {
  const response = await api.get(`/analysis/hackathon/${hackathonId}`);
  return response.data;
};

export const deleteAnalysis = async (id) => {
  const response = await api.delete(`/analysis/${id}`);
  return response.data;
};
