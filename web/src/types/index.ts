export type UserRole = 'admin' | 'volunteer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export type CampaignType = 'vaccination' | 'collection' | 'care_tip' | 'awareness';

export interface Campaign {
  id: string;
  title: string;
  description: string;
  type: CampaignType;
  startDate: string;
  endDate: string | null;
  location: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdById: string;
  createdAt: string;
  updatedAt: string;
}

export interface CollectionPoint {
  id: string;
  name: string;
  description: string | null;
  address: string;
  neighborhood: string | null;
  city: string;
  phone: string | null;
  openingHours: Record<string, string>;
  acceptedItems: string[];
  isActive: boolean;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
}

export type ArticleCategory = 'dog' | 'cat' | 'general';

export interface AwarenessArticle {
  id: string;
  title: string;
  content: string;
  category: ArticleCategory;
  breedSpecific: string | null;
  tags: string[];
  createdAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: Pick<User, 'id' | 'name' | 'email' | 'role'>;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}
