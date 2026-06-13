import type { CampaignType, ArticleCategory } from '../types';

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
}

export function formatDateShort(dateStr: string): string {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export const CAMPAIGN_TYPE_LABELS: Record<CampaignType, string> = {
  vaccination: 'Vacinação',
  collection: 'Arrecadação',
  care_tip: 'Dica de Cuidado',
  awareness: 'Conscientização',
};

export const CAMPAIGN_TYPE_COLORS: Record<CampaignType, string> = {
  vaccination: 'bg-blue-100 text-blue-700',
  collection: 'bg-amber-100 text-amber-700',
  care_tip: 'bg-green-100 text-green-700',
  awareness: 'bg-purple-100 text-purple-700',
};

export const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, string> = {
  dog: 'Cães',
  cat: 'Gatos',
  general: 'Geral',
};

export const WEEK_DAY_LABELS: Record<string, string> = {
  segunda: 'Segunda-feira',
  terca: 'Terça-feira',
  quarta: 'Quarta-feira',
  quinta: 'Quinta-feira',
  sexta: 'Sexta-feira',
  sabado: 'Sábado',
  domingo: 'Domingo',
};
