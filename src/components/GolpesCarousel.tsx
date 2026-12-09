import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ChevronLeft, ChevronRight } from 'lucide-react';
import { golpesData } from '../data/golpes';
import { EmAltaBadge } from './EmAltaBadge';

const AUTOPLAY_MS = 5000;

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);
  return matches;
};

export const GolpesCarousel: React.FC = () => {
  // Golpes "em alta" aparecem primeiro; o resto segue a ordem do catálogo.
  const golpes = useMemo(
    () => [...golpesData.filter((g) => g.emAlta), ...golpesData.filter((g) => !g.emAlta)],
    [],
  );

  const isDesktop = useMediaQuery('(min-width: 768px)');
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const perSlide = isDesktop ? 3 : 1;
  const slideCount = Math.ceil(golpes.length / perSlide);

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Ao trocar entre celular e desktop, mantém o primeiro golpe visível.
  useEffect(() => {
    setCurrent((c) => Math.min(c, slideCount - 1));
  }, [slideCount]);

  const next = () => setCurrent((c) => (c + 1) % slideCount);
  const prev = () => setCurrent((c) => (c - 1 + slideCount) % slideCount);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slideCount), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, slideCount]);

  const slides = Array.from({ length: slideCount }, (_, i) =>
    golpes.slice(i * perSlide, i * perSlide + perSlide),
  );

  return (
    <section className="py-16 bg-white" aria-roledescription="carrossel" aria-label="Golpes mais comuns">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Golpes Mais Comuns</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Conheça os golpes mais frequentes e aprenda como se proteger
          </p>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="overflow-hidden px-1 py-2">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slides.map((slide, i) => (
                <div
                  key={i}
                  className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-3 gap-6 px-1"
                  aria-hidden={i !== current}
                >
                  {slide.map((golpe) => (
                    <div
                      key={golpe.id}
                      className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex flex-col ${
                        golpe.emAlta ? 'ring-2 ring-red-500' : ''
                      }`}
                    >
                      <div className="relative">
                        <img src={golpe.img} alt={golpe.title} className="w-full h-48 object-cover" />
                        {golpe.emAlta && <EmAltaBadge className="absolute top-3 left-3" />}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-start space-x-3 mb-3">
                          <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{golpe.title}</h3>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{golpe.description}</p>
                        <Link
                          to={`/golpe/${golpe.id}`}
                          tabIndex={i === current ? 0 : -1}
                          className="self-start inline-flex items-center space-x-2 bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                        >
                          <span>Saiba Mais</span>
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label="Golpes anteriores"
            className="absolute left-0 md:-left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximos golpes"
            className="absolute right-0 md:-right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {slideCount > 10 ? (
          <p className="text-center text-sm text-gray-500 mt-6" aria-live="polite">
            {current + 1} de {slideCount}
          </p>
        ) : (
          <div className="flex justify-center flex-wrap gap-2 mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Ir para o grupo ${i + 1} de ${slideCount}`}
                aria-current={i === current}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === current ? 'bg-yellow-500' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
