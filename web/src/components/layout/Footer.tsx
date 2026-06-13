import { Link } from 'react-router-dom';
import { PawPrint, MapPin, Clock, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <PawPrint className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-bold text-white text-lg">
              Coleta<span className="text-amber-400">Pet</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Unindo a comunidade para cuidar melhor dos nossos pets. Cada doação faz a diferença na vida de um animal.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-3 text-sm uppercase tracking-wide">Ponto Principal</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span>Paróquia Santo Antônio<br />Rua Santo Antônio, 123 — Centro</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
              <span>Seg–Sex: 08h–12h e 14h–18h<br />Sáb: 08h–12h | Dom: após as missas</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-heading font-bold text-white mb-3 text-sm uppercase tracking-wide">Links Rápidos</h3>
          <ul className="space-y-1.5 text-sm">
            {[
              { to: '/pontos', label: 'Pontos de Coleta' },
              { to: '/campanhas', label: 'Campanhas' },
              { to: '/cuidados', label: 'Dicas de Cuidados' },
              { to: '/cadastro', label: 'Seja Voluntário' },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-amber-400 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-700 px-4 py-4">
        <p className="text-center text-xs text-slate-500 flex items-center justify-center gap-1">
          Feito com <Heart className="w-3 h-3 text-red-400 fill-current" /> para os pets da comunidade · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
