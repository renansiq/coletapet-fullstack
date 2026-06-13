import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { awarenessService } from '../services/awareness.service';
import { Spinner } from '../components/ui/Spinner';
import type { ArticleCategory } from '../types';
import { ARTICLE_CATEGORY_LABELS } from '../utils/helpers';

const TABS: { value: ArticleCategory | 'all'; label: string; emoji: string }[] = [
  { value: 'all', label: 'Todos', emoji: '🌿' },
  { value: 'dog', label: 'Cães', emoji: '🐕' },
  { value: 'cat', label: 'Gatos', emoji: '🐈' },
  { value: 'general', label: 'Geral', emoji: '💡' },
];

export function AwarenessPage() {
  const [tab, setTab] = useState<ArticleCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data: articles, isLoading } = useQuery({
    queryKey: ['awareness', tab],
    queryFn: () => awarenessService.getAll(tab === 'all' ? undefined : tab),
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-green-600" />
          </div>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-slate-800">
            Cuidados com Pets
          </h1>
        </div>
        <p className="text-slate-500">
          Dicas e informações para garantir a saúde e bem-estar do seu cão ou gato.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-amber-100">
        {TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === t.value
                ? 'border-amber-500 text-amber-700'
                : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <span>{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </div>

      {isLoading && <Spinner />}

      {articles && articles.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhum artigo encontrado.</p>
        </div>
      )}

      {articles && articles.length > 0 && (
        <div className="space-y-4">
          {articles.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl shadow-sm border border-amber-50 overflow-hidden">
              <button
                className="w-full text-left p-5"
                onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                        {TABS.find(t => t.value === article.category)?.emoji} {ARTICLE_CATEGORY_LABELS[article.category]}
                      </span>
                      {article.breedSpecific && (
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full text-xs">
                          {article.breedSpecific}
                        </span>
                      )}
                    </div>
                    <h3 className="font-heading font-bold text-slate-800 text-base">{article.title}</h3>
                    {expandedId !== article.id && (
                      <p className="text-slate-500 text-sm mt-1 line-clamp-2">{article.content}</p>
                    )}
                  </div>
                  <span className="text-amber-400 text-xl mt-1">{expandedId === article.id ? '−' : '+'}</span>
                </div>
              </button>

              {expandedId === article.id && (
                <div className="px-5 pb-5">
                  <div className="h-px bg-amber-100 mb-4" />
                  <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{article.content}</p>
                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {article.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full text-xs">#{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
