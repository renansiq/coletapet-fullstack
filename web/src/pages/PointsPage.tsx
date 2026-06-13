import { useQuery } from '@tanstack/react-query';
import { MapPin } from 'lucide-react';
import { pointsService } from '../services/points.service';
import { PointCard } from '../components/points/PointCard';
import { Spinner } from '../components/ui/Spinner';

export function PointsPage() {
  const { data: points, isLoading, error } = useQuery({
    queryKey: ['points'],
    queryFn: () => pointsService.getAll(),
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
            <MapPin className="w-5 h-5 text-teal-600" />
          </div>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800">
            Pontos de Coleta
          </h1>
        </div>
        <p className="text-slate-500 text-base">
          Leve sua doação em um destes locais. Ração, brinquedos e acessórios são sempre bem-vindos!
        </p>
      </div>

      {isLoading && <Spinner />}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-red-700 text-sm">
          Não foi possível carregar os pontos de coleta. Tente novamente mais tarde.
        </div>
      )}

      {points && points.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhum ponto de coleta cadastrado ainda.</p>
        </div>
      )}

      {points && points.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {points.map((point) => (
            <PointCard key={point.id} point={point} />
          ))}
        </div>
      )}
    </div>
  );
}
