import { useState, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { books } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function Portfolio() {
  const reveal = useScrollReveal();
  const [filter, setFilter] = useState<string>('All');

  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre));
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(
    () => (filter === 'All' ? books : books.filter((b) => b.genre === filter)),
    [filter]
  );

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Books we have brought to life"
        subtitle="A selection of covers from our published authors. Every book below was edited, designed, and distributed by the Quill & Page team."
        breadcrumb="Portfolio"
      />

      <section className="section-pad bg-cream-100">
        <div className="container-x">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12" ref={reveal}>
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => setFilter(g)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === g
                    ? 'bg-navy-800 text-cream-50 shadow-md'
                    : 'bg-white text-navy-600 border border-navy-200 hover:border-navy-400 hover:text-navy-900'
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {filtered.map((book, i) => (
              <div
                key={book.id}
                ref={reveal}
                className="group"
                style={{ transitionDelay: `${(i % 8) * 60}ms` }}
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg aspect-[3/4] mb-4">
                  <img
                    src={book.image}
                    alt={book.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end p-5">
                    <span className="text-cream-100 text-xs font-semibold uppercase tracking-wide bg-gold-500 text-navy-950 px-3 py-1 rounded-full mb-3">
                      {book.genre}
                    </span>
                    <h3 className="font-serif font-bold text-cream-50 text-lg leading-tight text-center mb-1">
                      {book.title}
                    </h3>
                    <p className="text-cream-200/80 text-sm">{book.author}</p>
                  </div>
                </div>
                <h3 className="font-serif font-bold text-navy-900 text-lg leading-tight">
                  {book.title}
                </h3>
                <p className="text-navy-500 text-sm">{book.author}</p>
                <span className="inline-block mt-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
                  {book.genre}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream-50">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            Your book could be next
          </h2>
          <p className="text-navy-600 text-lg mb-8">
            Start your publishing journey with a free, no-obligation quote.
          </p>
          <button onClick={() => navigate('/contact')} className="btn-primary">
            Get a Free Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </>
  );
}
