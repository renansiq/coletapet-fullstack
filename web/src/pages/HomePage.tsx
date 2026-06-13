import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Heart, Package, MapPin, ChevronRight } from 'lucide-react';
import { campaignsService } from '../services/campaigns.service';
import { awarenessService } from '../services/awareness.service';
import { pointsService } from '../services/points.service';
import { CampaignCard } from '../components/campaigns/CampaignCard';
import { Button } from '../components/ui/Button';

export function HomePage() {
  const { data: campaigns } = useQuery({
    queryKey: ['campaigns'],
    queryFn: () => campaignsService.getAll(),
  });

  const { data: articles } = useQuery({
    queryKey: ['awareness'],
    queryFn: () => awarenessService.getAll(),
  });

  const { data: points } = useQuery({
    queryKey: ['points'],
    queryFn: () => pointsService.getAll(),
  });

  const mainPoint = points?.[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 paw-pattern">
        <div className="absolute inset-0 opacity-10">
          {/* decorative paw prints */}
          <div className="absolute top-8 right-8 text-8xl select-none">🐾</div>
          <div className="absolute bottom-8 left-4 text-6xl select-none">🐾</div>
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-white text-sm font-medium mb-6">
            <Heart className="w-4 h-4 fill-current" />
            Juntos pelos pets da nossa comunidade
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-5 leading-tight">
            Doe ração.<br />
            Salve uma vida. 🐶🐱
          </h1>
          <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            O <strong>Coleta Pet</strong> conecta doadores com pontos de coleta de ração e acessórios para cães e gatos em situação de vulnerabilidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/pontos">
              <Button variant="white" size="lg" className="w-full sm:w-auto">
                <MapPin className="w-5 h-5" />
                Ver pontos de coleta
              </Button>
            </Link>
            <Link to="/campanhas">
              <Button size="lg" variant="ghost" className="border-white text-white hover:bg-white/20 w-full sm:w-auto">
                Ver campanhas
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-white py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800 text-center mb-10">
            Como ajudar é simples!
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Package, step: '1', title: 'Separe a doação', desc: 'Ração seca ou úmida, petiscos, brinquedos, coleiras — qualquer item faz diferença!', color: 'bg-amber-100 text-amber-600' },
              { icon: MapPin, step: '2', title: 'Leve ao ponto', desc: 'Encontre o ponto de coleta mais próximo de você e entregue sua doação no horário de atendimento.', color: 'bg-teal-100 text-teal-600' },
              { icon: Heart, step: '3', title: 'Ajude um animal', desc: 'Sua doação vai diretamente para cães e gatos que precisam de cuidado e alimentação.', color: 'bg-orange-100 text-orange-600' },
            ].map(({ icon: Icon, step, title, desc, color }) => (
              <div key={step} className="flex flex-col items-center text-center p-6 rounded-2xl bg-amber-50">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className="w-6 h-6 bg-amber-500 text-white text-xs font-bold rounded-full flex items-center justify-center mb-3">{step}</div>
                <h3 className="font-heading font-bold text-slate-800 text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ponto de coleta em destaque */}
      {mainPoint && (
        <section className="bg-teal-50 py-14">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading font-bold text-2xl text-slate-800">📍 Ponto de coleta</h2>
              <Link to="/pontos" className="text-teal-600 text-sm font-medium flex items-center gap-1 hover:text-teal-700">
                Ver todos <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-teal-100 max-w-xl">
              <h3 className="font-heading font-bold text-xl text-slate-800 mb-1">{mainPoint.name}</h3>
              <p className="text-slate-500 text-sm mb-4">
                {mainPoint.address}{mainPoint.neighborhood ? `, ${mainPoint.neighborhood}` : ''} — {mainPoint.city}
              </p>
              {mainPoint.description && (
                <p className="text-slate-600 text-sm mb-4">{mainPoint.description}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {mainPoint.acceptedItems.slice(0, 4).map((item) => (
                  <span key={item} className="px-2.5 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-medium">{item}</span>
                ))}
                {mainPoint.acceptedItems.length > 4 && (
                  <span className="px-2.5 py-1 bg-slate-100 text-slate-500 rounded-full text-xs">+{mainPoint.acceptedItems.length - 4} itens</span>
                )}
              </div>
              <Link to="/pontos">
                <Button variant="secondary" size="sm">Ver horários completos</Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Campanhas ativas */}
      {campaigns && campaigns.length > 0 && (
        <section className="bg-amber-50 py-14">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading font-bold text-2xl text-slate-800">📣 Campanhas ativas</h2>
              <Link to="/campanhas" className="text-amber-600 text-sm font-medium flex items-center gap-1 hover:text-amber-700">
                Ver todas <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {campaigns.slice(0, 3).map((c) => (
                <CampaignCard key={c.id} campaign={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Artigos de conscientização */}
      {articles && articles.length > 0 && (
        <section className="bg-white py-14">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading font-bold text-2xl text-slate-800">🐾 Cuide bem do seu pet</h2>
              <Link to="/cuidados" className="text-amber-600 text-sm font-medium flex items-center gap-1 hover:text-amber-700">
                Ver mais <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {articles.slice(0, 2).map((a) => (
                <div key={a.id} className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-600 mb-2 block">
                    {a.category === 'dog' ? '🐕 Cães' : a.category === 'cat' ? '🐈 Gatos' : '🌿 Geral'}
                  </span>
                  <h3 className="font-heading font-bold text-slate-800 text-base mb-2">{a.title}</h3>
                  <p className="text-slate-500 text-sm line-clamp-3">{a.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-teal-600 to-teal-700 py-14">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white mb-3">
            Quer fazer mais pela causa?
          </h2>
          <p className="text-teal-100 mb-6 text-base">
            Cadastre-se como voluntário e receba novidades sobre campanhas e ações de cuidado animal.
          </p>
          <Link to="/cadastro">
            <Button variant="white" size="lg" className="text-teal-700 hover:bg-teal-50">
              Virar voluntário
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
