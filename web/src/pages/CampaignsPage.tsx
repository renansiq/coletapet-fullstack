import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Megaphone } from 'lucide-react';
import { campaignsService } from '../services/campaigns.service';
import { CampaignCard } from '../components/campaigns/CampaignCard';
import { Spinner } from '../components/ui/Spinner';
import type { CampaignType } from '../types';
import { CAMPAIGN_TYPE_LABELS } from '../utils/helpers';

const FILTER_OPTIONS: { value: CampaignType | 'all'; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'vaccination', label: CAMPAIGN_TYPE_LABELS.vaccination },
  { value: 'collection', label: CAMPAIGN_TYPE_LABELS.collection },
  { value: 'care_tip', label: CAMPAIGN_TYPE_LABELS.care_tip },
  { value: 'awareness', label: CAMPAIGN_TYPE_LABELS.awareness },
];

export function CampaignsPage() {
  const [filter, setFilter] = useState<CampaignType | 'all'>('all');

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns', filter],
    queryFn: () => campaignsService.getAll(filter === 'all' ? undefined : filter),
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-amber-600" />
          </div>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800">
            Campanhas
          </h1>
        </div>
        <p className="text-slate-500">
          Fique por dentro das iniciativas de vacinação, arrecadação e cuidados com pets.
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === opt.value
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-amber-300 hover:text-amber-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {isLoading && <Spinner />}

      {campaigns && campaigns.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhuma campanha encontrada para este filtro.</p>
        </div>
      )}

      {campaigns && campaigns.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>
      )}
    </div>
  );
}
