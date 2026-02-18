import axios from 'axios';

const API_URL = 'http://localhost:8000';

export default {
    getCurriculum: () => axios.get(`${API_URL}/curriculum/`),
    getIndustries: () => axios.get(`${API_URL}/curriculum/industries`),
    getUser: (userId) => axios.get(`${API_URL}/user/${userId}`),
    updateProgress: (userId, industry, completedItems) => axios.post(`${API_URL}/user/${userId}/progress`, { industry, completed_items: completedItems }),
    addToPortfolio: (userId, item) => axios.post(`${API_URL}/user/${userId}/portfolio`, item),
    removeFromPortfolio: (userId, itemId) => axios.delete(`${API_URL}/user/${userId}/portfolio/${itemId}`),
    chat: (userId, message, history) => axios.post(`${API_URL}/chat/`, { user_id: userId, message, history })
};
