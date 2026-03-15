import api from './api';

export const videoService = {
  getAll: async () => {
    const response = await api.get('/videos');
    return response.data;
  },
  getByCategory: async (category: string) => {
    const response = await api.get(`/videos/category/${category}`);
    return response.data;
  }
};

export const expertService = {
  getAll: async () => {
    const response = await api.get('/experts');
    return response.data;
  }
};

export const articleService = {
  getAll: async () => {
    const response = await api.get('/articles');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/articles/${id}`);
    return response.data;
  }
};

export const consultationService = {
  create: async (data: any) => {
    const response = await api.post('/consultations/create', data);
    return response.data;
  }
};
