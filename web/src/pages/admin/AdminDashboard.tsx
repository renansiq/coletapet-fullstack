import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Megaphone, Plus, LayoutDashboard } from 'lucide-react';
import { campaignsService } from '../../services/campaigns.service';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { CAMPAIGN_TYPE_LABELS, CAMPAIGN_TYPE_COLORS, formatDateShort } from '../../utils/helpers';

export function AdminDashboard() {
  const { user } = useAuthStore();

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => campaignsService.getAll(),
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 bg-teal-100 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-teal-600" />
            </div>
            <h1 className="font-heading font-bold text-2xl text-slate-800">Painel Admin</h1>
          </div>
          <p className="text-slate-500 text-sm">Bem-vindo, {user?.name}!</p>
        </div>
        <Link to="/admin/campanhas/nova">
          <Button>
            <Plus className="w-4 h-4" />
            Nova campanha
          </Button>
        </Link>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-amber-50">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
            <Megaphone className="w-5 h-5 text-amber-600" />
          </div>
          <p className="text-2xl font-heading font-bold text-slate-800">{campaigns?.length ?? '—'}</p>
          <p className="text-xs text-slate-500 mt-0.5">Campanhas ativas</p>
        </div>
      </div>

      {/* Campanhas recentes */}
      <div className="bg-white rounded-2xl shadow-sm border border-amber-50 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-amber-50">
          <h2 className="font-heading font-semibold text-slate-800">Campanhas</h2>
          <Link to="/admin/campanhas" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
            Gerenciar →
          </Link>
        </div>

        {isLoading && <div className="p-5 text-sm text-slate-400">Carregando...</div>}

        {campaigns && campaigns.length === 0 && (
          <div className="p-8 text-center text-slate-400 text-sm">
            Nenhuma campanha cadastrada ainda.
          </div>
        )}

        {campaigns && campaigns.length > 0 && (
          <div className="divide-y divide-amber-50">
            {campaigns.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3.5 gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{c.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{formatDateShort(c.startDate)}{c.endDate ? ` — ${formatDateShort(c.endDate)}` : ' (em andamento)'}</p>
                </div>
                <Badge label={CAMPAIGN_TYPE_LABELS[c.type]} className={`${CAMPAIGN_TYPE_COLORS[c.type]} shrink-0`} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
