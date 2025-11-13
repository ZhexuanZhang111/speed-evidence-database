import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error.response?.data || error.message);
  }
);

export const articlesAPI = {
  // 获取所有文章
  getArticles: (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return api.get(`/articles?${params}`);
  },

  // 提交新文章
  createArticle: (articleData) => {
    return api.post('/articles', articleData);
  },

  // 获取软件工程实践列表
  getPractices: () => {
    return api.get('/articles/practices');
  },

  // 根据实践获取主张列表
  getClaims: (practice) => {
    return api.get(`/articles/claims?practice=${practice}`);
  },

  // 为文章评分
  rateArticle: (id, rating) => {
    return api.post(`/articles/${id}/rate`, { rating });
  },

  // 获取文章详情
  getArticle: (id) => {
    return api.get(`/articles/${id}`);
  },

  // 获取统计信息
  getStats: () => {
    return api.get('/articles/stats');
  },

    // 添加审核相关方法
  updateStatus: (id, status, notes) => {
    return api.put(`/articles/${id}/status`, { status, notes });
  },

  // 获取特定状态的文章
  getArticlesByStatus: (status) => {
    return api.get(`/articles?status=${status}`);
  },
};

export default api;