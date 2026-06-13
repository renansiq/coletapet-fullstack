import api from './api';
import type { Campaign, CampaignType } from '../types';

export interface CreateCampaignData {
  title: string;
  description: string;
  type: CampaignType;
  startDate: string;
  endDate?: string;
  location?: string;
  imageUrl?: string;
}

export const campaignsService = {
  getAll: async (type?: CampaignType): Promise<Campaign[]> => {
    const params = type ? { type } : {};
    const res = await api.get<Campaign[]>('/campaigns', { params });
    return res.data;
  },
  getOne: async (id: string): Promise<Campaign> => {
    const res = await api.get<Campaign>(`/campaigns/${id}`);
    return res.data;
  },
  create: async (data: CreateCampaignData): Promise<Campaign> => {
    const res = await api.post<Campaign>('/campaigns', data);
    return res.data;
  },
  update: async (id: string, data: Partial<CreateCampaignData> & { isActive?: boolean }): Promise<Campaign> => {
    const res = await api.patch<Campaign>(`/campaigns/${id}`, data);
    return res.data;
  },
  remove: async (id: string): Promise<void> => {
    await api.delete(`/campaigns/${id}`);
  },
};
