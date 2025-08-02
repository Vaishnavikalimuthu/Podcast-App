import axios from 'axios';

const API_BASE = 'http://localhost:8000/spotify'; 

export const searchPodcasts = (query) => {
  return axios.get(`${API_BASE}/search/`, {
    params: { q: query },
  });
};

export const fetchEpisodes = (showId) => {
  return axios.get(`${API_BASE}/episodes/${showId}/`);
};

export const askQuestionAPI = (description, question) => {
  return axios.post(`${API_BASE}/ask-question/`, {
    description,
    question,
  });
};
