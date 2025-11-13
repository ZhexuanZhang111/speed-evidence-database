import React, { createContext, useContext, useReducer } from 'react';
import { articlesAPI } from '../services/api';

const ArticlesContext = createContext();

const initialState = {
  articles: [],
  practices: [],
  claims: [],
  loading: false,
  error: null,
  filters: {
    sePractice: '',
    claim: '',
    yearFrom: '',
    yearTo: '',
  },
};

const articlesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_ARTICLES':
      return { ...state, articles: action.payload, loading: false, error: null };
    
    case 'SET_PRACTICES':
      return { ...state, practices: action.payload };
    
    case 'SET_CLAIMS':
      return { ...state, claims: action.payload };
    
    case 'SET_FILTERS':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    
    case 'CLEAR_FILTERS':
      return { ...state, filters: initialState.filters };
    
    default:
      return state;
  }
};

export const ArticlesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(articlesReducer, initialState);

  const actions = {
    setLoading: (loading) => dispatch({ type: 'SET_LOADING', payload: loading }),
    
    setError: (error) => dispatch({ type: 'SET_ERROR', payload: error }),
    
    setArticles: (articles) => dispatch({ type: 'SET_ARTICLES', payload: articles }),
    
    setPractices: (practices) => dispatch({ type: 'SET_PRACTICES', payload: practices }),
    
    setClaims: (claims) => dispatch({ type: 'SET_CLAIMS', payload: claims }),
    
    setFilters: (filters) => dispatch({ type: 'SET_FILTERS', payload: filters }),
    
    clearFilters: () => dispatch({ type: 'CLEAR_FILTERS' }),

    // 搜索文章
    searchArticles: async (filters = {}) => {
      try {
        actions.setLoading(true);
        const articles = await articlesAPI.getArticles(filters);
        actions.setArticles(articles);
        return articles;
      } catch (error) {
        actions.setError(error.message || '搜索失败');
        throw error;
      }
    },

    // 加载实践列表
    loadPractices: async () => {
      try {
        const practices = await articlesAPI.getPractices();
        actions.setPractices(practices);
        return practices;
      } catch (error) {
        actions.setError(error.message || '加载实践列表失败');
        throw error;
      }
    },

    // 加载主张列表
    loadClaims: async (practice) => {
      try {
        const claims = await articlesAPI.getClaims(practice);
        actions.setClaims(claims);
        return claims;
      } catch (error) {
        actions.setError(error.message || '加载主张列表失败');
        throw error;
      }
    },

    // 提交文章
    submitArticle: async (articleData) => {
      try {
        actions.setLoading(true);
        const result = await articlesAPI.createArticle(articleData);
        actions.setLoading(false);
        return result;
      } catch (error) {
        actions.setError(error.message || '提交失败');
        throw error;
      }
    },

    // 评分文章
    rateArticle: async (id, rating) => {
      try {
        const result = await articlesAPI.rateArticle(id, rating);
        // 重新搜索以更新列表
        actions.searchArticles(state.filters);
        return result;
      } catch (error) {
        actions.setError(error.message || '评分失败');
        throw error;
      }
    },
  };

  return (
    <ArticlesContext.Provider value={{ ...state, ...actions }}>
      {children}
    </ArticlesContext.Provider>
  );
};

export const useArticles = () => {
  const context = useContext(ArticlesContext);
  if (!context) {
    throw new Error('useArticles must be used within an ArticlesProvider');
  }
  return context;
};