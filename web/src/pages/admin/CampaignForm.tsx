import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { campaignsService } from '../../services/campaigns.service';
import { Button } from '../../components/ui/Button';
import type { CampaignType } from '../../types';
import { CAMPAIGN_TYPE_LABELS } from '../../utils/helpers';

const schema = z.object({
  title: z.string().min(3, 'Mínimo 3 caracteres'),
  description: z.string().min(10, 'Mínimo 10 caracteres'),
  type: z.enum(['vaccination', 'collection', 'care_tip', 'awareness'] as const),
  startDate: z.string().min(1, 'Data obrigatória'),
  endDate: z.string().optional(),
  location: z.string().optional(),
  imageUrl: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const inputClass = 'w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none text-sm transition';
const labelClass = 'block text-sm font-medium text-slate-700 mb-1.5';

export function CampaignForm() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: existing } = useQuery({
    queryKey: ['campaign', id],
    queryFn: () => campaignsService.getOne(id!),
    enabled: isEditing,
  });

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        description: existing.description,
        type: existing.type as CampaignType,
        startDate: existing.startDate,
        endDate: existing.endDate ?? '',
        location: existing.location ?? '',
        imageUrl: existing.imageUrl ?? '',
      });
    }
  }, [existing, reset]);

  const mutation = useMutation({
    mutationFn: (data: FormData) =>
      isEditing
        ? campaignsService.update(id!, data)
        : campaignsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
      toast.success(isEditing ? 'Campanha atualizada!' : 'Campanha criada!');
      navigate('/admin/campanhas');
    },
    onError: () => toast.error('Erro ao salvar campanha'),
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/admin/campanhas" className="p-2 rounded-lg hover:bg-amber-50 text-slate-500 hover:text-slate-700 transition">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-heading font-bold text-2xl text-slate-800">
          {isEditing ? 'Editar campanha' : 'Nova campanha'}
        </h1>
      </div>

      <form onSubmit={handleSubmit((d) => mutation.mutate(d))} className="bg-white rounded-2xl shadow-sm border border-amber-50 p-6 space-y-5">
        <div>
          <label className={labelClass}>Título *</label>
          <input {...register('title')} placeholder="Nome da campanha" className={inputClass} />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Tipo *</label>
          <select {...register('type')} className={inputClass}>
            <option value="">Selecione o tipo</option>
            {(Object.entries(CAMPAIGN_TYPE_LABELS) as [CampaignType, string][]).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Descrição *</label>
          <textarea
            {...register('description')}
            rows={4}
            placeholder="Descreva a campanha..."
            className={`${inputClass} resize-none`}
          />
          {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Data de início *</label>
            <input {...register('startDate')} type="date" className={inputClass} />
            {errors.startDate && <p className="text-red-500 text-xs mt-1">{errors.startDate.message}</p>}
          </div>
          <div>
            <label className={labelClass}>Data de término</label>
            <input {...register('endDate')} type="date" className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Local</label>
          <input {...register('location')} placeholder="Ex: Paróquia Santo Antônio" className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>URL da imagem</label>
          <input {...register('imageUrl')} placeholder="https://..." className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <Link to="/admin/campanhas" className="flex-1">
            <Button variant="ghost" className="w-full" type="button">Cancelar</Button>
          </Link>
          <Button type="submit" loading={isSubmitting || mutation.isPending} className="flex-1">
            <Save className="w-4 h-4" />
            {isEditing ? 'Salvar alterações' : 'Criar campanha'}
          </Button>
        </div>
      </form>
    </div>
  );
}
