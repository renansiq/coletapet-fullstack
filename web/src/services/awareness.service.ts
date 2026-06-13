import api from './api';
import type { AwarenessArticle, ArticleCategory } from '../types';

export const awarenessService = {
  getAll: async (category?: ArticleCategory): Promise<AwarenessArticle[]> => {
    const params = category ? { category } : {};
    const res = await api.get<AwarenessArticle[]>('/awareness', { params });
    return res.data;
  },
  getOne: async (id: string): Promise<AwarenessArticle> => {
    const res = await api.get<AwarenessArticle>(`/awareness/${id}`);
    return res.data;
  },
};
