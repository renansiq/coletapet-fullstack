import { MapPin, Phone, Clock } from 'lucide-react';
import type { CollectionPoint } from '../../types';
import { WEEK_DAY_LABELS } from '../../utils/helpers';

interface PointCardProps {
  point: CollectionPoint;
}

export function PointCard({ point }: PointCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-teal-50 overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-teal-400 to-teal-600" />
      <div className="p-5">
        <h3 className="font-heading font-bold text-slate-800 text-lg mb-1">{point.name}</h3>

        <div className="flex items-start gap-1.5 text-slate-500 text-sm mb-4">
          <MapPin className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
          <span>{point.address}{point.neighborhood ? `, ${point.neighborhood}` : ''} — {point.city}</span>
        </div>

        {point.phone && (
          <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-4">
            <Phone className="w-4 h-4 text-teal-600 shrink-0" />
            <span>{point.phone}</span>
          </div>
        )}

        <div className="mb-4">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 mb-2">
            <Clock className="w-4 h-4 text-teal-600" />
            <span>Horários</span>
          </div>
          <div className="space-y-1">
            {Object.entries(point.openingHours).map(([day, hours]) => (
              <div key={day} className="flex justify-between text-xs text-slate-600">
                <span className="font-medium w-28">{WEEK_DAY_LABELS[day] ?? day}</span>
                <span className="text-right">{hours}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-700 mb-2">Itens aceitos:</p>
          <div className="flex flex-wrap gap-1.5">
            {point.acceptedItems.map((item) => (
              <span key={item} className="px-2 py-0.5 bg-teal-50 text-teal-700 rounded-full text-xs font-medium">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
