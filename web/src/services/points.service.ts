import api from './api';
import type { CollectionPoint } from '../types';

export const pointsService = {
  getAll: async (): Promise<CollectionPoint[]> => {
    const res = await api.get<CollectionPoint[]>('/points');
    return res.data;
  },
  getOne: async (id: string): Promise<CollectionPoint> => {
    const res = await api.get<CollectionPoint>(`/points/${id}`);
    return res.data;
  },
};
