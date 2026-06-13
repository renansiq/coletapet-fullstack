import { CalendarDays, MapPin } from 'lucide-react';
import type { Campaign } from '../../types';
import { Badge } from '../ui/Badge';
import { CAMPAIGN_TYPE_LABELS, CAMPAIGN_TYPE_COLORS, formatDateShort } from '../../utils/helpers';

interface CampaignCardProps {
  campaign: Campaign;
}

const campaignIcons: Record<string, string> = {
  vaccination: '💉',
  collection: '🧡',
  care_tip: '🌿',
  awareness: '💜',
};

export function CampaignCard({ campaign }: CampaignCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-amber-50 overflow-hidden flex flex-col">
      <div className="h-3 bg-gradient-to-r from-amber-400 to-orange-400" />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="text-2xl" aria-hidden="true">{campaignIcons[campaign.type]}</span>
          <Badge
            label={CAMPAIGN_TYPE_LABELS[campaign.type]}
            className={CAMPAIGN_TYPE_COLORS[campaign.type]}
          />
        </div>

        <h3 className="font-heading font-bold text-slate-800 text-base leading-tight mb-2 line-clamp-2">
          {campaign.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
          {campaign.description}
        </p>

        <div className="space-y-1.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>
              {formatDateShort(campaign.startDate)}
              {campaign.endDate ? ` — ${formatDateShort(campaign.endDate)}` : ' (em andamento)'}
            </span>
          </div>
          {campaign.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="line-clamp-1">{campaign.location}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
