import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Megaphone } from 'lucide-react';
import toast from 'react-hot-toast';
import { campaignsService } from '../../services/campaigns.service';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Spinner } from '../../components/ui/Spinner';
import { CAMPAIGN_TYPE_LABELS, CAMPAIGN_TYPE_COLORS, formatDateShort } from '../../utils/helpers';

export function CampaignManagePage() {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => campaignsService.getAll(),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => campaignsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
      toast.success('Campanha removida');
      setDeleteId(null);
    },
    onError: () => toast.error('Erro ao remover campanha'),
  });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-amber-600" />
          </div>
          <h1 className="font-heading font-bold text-2xl text-slate-800">Gerenciar Campanhas</h1>
        </div>
        <Link to="/admin/campanhas/nova">
          <Button>
            <Plus className="w-4 h-4" />
            Nova campanha
          </Button>
        </Link>
      </div>

      {isLoading && <Spinner />}

      {campaigns && campaigns.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="mb-4">Nenhuma campanha cadastrada.</p>
          <Link to="/admin/campanhas/nova">
            <Button size="sm">Criar primeira campanha</Button>
          </Link>
        </div>
      )}

      {campaigns && campaigns.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-amber-50 overflow-hidden">
          <div className="divide-y divide-amber-50">
            {campaigns.map((c) => (
              <div key={c.id} className="flex items-center gap-3 px-5 py-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="font-medium text-slate-800 text-sm">{c.title}</span>
                    <Badge label={CAMPAIGN_TYPE_LABELS[c.type]} className={`${CAMPAIGN_TYPE_COLORS[c.type]} text-xs`} />
                  </div>
                  <p className="text-xs text-slate-400">
                    {formatDateShort(c.startDate)}
                    {c.endDate ? ` — ${formatDateShort(c.endDate)}` : ' (em andamento)'}
                    {c.location && ` · ${c.location}`}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link to={`/admin/campanhas/${c.id}/editar`}>
                    <button className="p-2 rounded-lg hover:bg-amber-50 text-slate-400 hover:text-amber-600 transition-colors">
                      <Pencil className="w-4 h-4" />
                    </button>
                  </Link>
                  <button
                    onClick={() => setDeleteId(c.id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal open={!!deleteId} onClose={() => setDeleteId(null)} title="Remover campanha">
        <p className="text-slate-600 text-sm mb-6">
          Tem certeza que deseja remover esta campanha? Ela não aparecerá mais para os visitantes.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={() => setDeleteId(null)}>Cancelar</Button>
          <Button
            variant="danger"
            loading={deleteMutation.isPending}
            onClick={() => deleteId && deleteMutation.mutate(deleteId)}
          >
            Remover
          </Button>
        </div>
      </Modal>
    </div>
  );
}
