import { Star, Quote, ArrowRight } from 'lucide-react';
import { testimonials } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function Testimonials() {
  const reveal = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Author success stories"
        subtitle="Real words from real authors we have had the privilege of publishing. Over 1,800 authors have trusted us with their manuscripts."
        breadcrumb="Testimonials"
      />

      <section className="section-pad bg-cream-100">
        <div className="container-x">
          {/* Rating summary */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-14 p-6 bg-white rounded-2xl border border-navy-100 max-w-xl mx-auto" ref={reveal}>
            <div className="text-center">
              <p className="text-5xl font-bold text-navy-900 font-serif">4.9</p>
              <div className="flex gap-0.5 justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                ))}
              </div>
            </div>
            <div className="h-14 w-px bg-navy-100 hidden sm:block" />
            <p className="text-navy-600 text-center sm:text-left">
              Based on <span className="font-bold text-navy-900">1,200+</span>{' '}
              verified author reviews across Google, Trustpilot, and our
              post-publication surveys.
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                ref={reveal}
                className="bg-white rounded-2xl p-7 border border-navy-100 card-hover flex flex-col"
                style={{ transitionDelay: `${(i % 6) * 70}ms` }}
              >
                <Quote className="w-8 h-8 text-gold-400 mb-4" fill="currentColor" />
                <p className="text-navy-700 leading-relaxed flex-1 mb-6">
                  “{t.quote}”
                </p>
                <div className="flex items-center gap-4 pt-5 border-t border-navy-100">
                  <img
                    src={t.avatar}
                    alt={t.alt}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-gold-400/30"
                  />
                  <div>
                    <p className="font-bold text-navy-900">{t.name}</p>
                    <p className="text-navy-500 text-xs">{t.role}</p>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-3 h-3 fill-gold-400 text-gold-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream-50">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            Join 1,800+ published authors
          </h2>
          <p className="text-navy-600 text-lg mb-8">
            Your story deserves the same care. Get a free quote today.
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
