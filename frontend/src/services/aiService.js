import api from "../api/axios";

export const generateRequirements = async (projectIdea, hackathonId = null) => {
  const response = await api.post("/ai/requirements", {
    project_idea: projectIdea,
    hackathon_id: hackathonId,
  });
  return response.data;
};

export const generateArchitecture = async (projectIdea, hackathonId = null) => {
  const response = await api.post("/architecture/generate", {
    project_idea: projectIdea,
    hackathon_id: hackathonId,
  });
  return response.data;
};

export const generatePlanning = async (projectIdea, hackathonId = null) => {
  const response = await api.post("/ai/planning", {
    project_idea: projectIdea,
    hackathon_id: hackathonId,
  });
  return response.data;
};

export const generateJudgeReport = async (projectIdea, hackathonId = null) => {
  const response = await api.post("/evaluation/generate", {
    project_idea: projectIdea,
    hackathon_id: hackathonId,
  });
  return response.data;
};
