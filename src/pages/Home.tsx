import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, Star, Quote, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { services, stats, trustBadges, books, testimonials } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';

export default function Home() {
  const reveal = useScrollReveal();

  return (
    <>
      <Hero />
      <ServicesPreview reveal={reveal} />
      <WhyChooseUs reveal={reveal} />
      <StatsSection reveal={reveal} />
      <FeaturedPortfolio reveal={reveal} />
      <TestimonialsCarousel />
      <CtaBanner />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  return (
    <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 bg-navy-900 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/9572404/pexels-photo-9572404.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Cozy writing workspace with typewriter and open books"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/95 to-navy-800/90" />
      </div>

      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-burgundy-700/15 rounded-full blur-3xl" />

      <div className="container-x relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <span className="heading-eyebrow !text-gold-400">
            Full-Service Book Publishing
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-cream-50 leading-[1.08] mb-6">
            Turn your manuscript into a{' '}
            <span className="text-gold-400 italic">published book</span> the
            world will read.
          </h1>
          <p className="text-lg text-cream-200/80 leading-relaxed mb-8 max-w-xl">
            From first draft to bookstore shelf — we provide professional
            editing, custom cover design, global distribution, and marketing
            that sells. You keep 100% of your rights and royalties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={() => navigate('/contact')} className="btn-primary">
              Get a Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-cream-200/30 text-cream-100 font-semibold tracking-wide transition-all duration-300 hover:bg-cream-100 hover:text-navy-900 hover:-translate-y-0.5"
            >
              Explore Services
            </button>
          </div>

          {/* Mini trust row */}
          <div className="flex items-center gap-6 mt-10 pt-8 border-t border-navy-700/50">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <p className="text-sm text-cream-200/70">
              <span className="font-semibold text-cream-100">4.9/5</span> from
              1,200+ authors
            </p>
          </div>
        </div>

        {/* Hero image card */}
        <div className="relative hidden lg:block animate-fade-up [animation-delay:200ms]">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-navy-950/50">
            <img
              src="https://images.pexels.com/photos/261956/pexels-photo-261956.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Open book with red bookmark"
              className="w-full h-[480px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
          </div>
          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-6 bg-cream-50 rounded-xl shadow-xl p-5 w-56 animate-float">
            <p className="text-3xl font-bold text-navy-900 font-serif">2,400+</p>
            <p className="text-sm text-navy-600">Books published worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Services Preview ───────────────────── */
function ServicesPreview({ reveal }: { reveal: (n: HTMLElement | null) => void }) {
  return (
    <section className="section-pad bg-cream-100">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto mb-14" ref={reveal}>
          <span className="heading-eyebrow">What We Do</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Everything you need to publish a book
          </h2>
          <p className="text-navy-600 text-lg leading-relaxed">
            Six complete services under one roof. Choose what you need or let us
            build a custom package for your project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                ref={reveal}
                className="group bg-white rounded-2xl p-8 border border-navy-100 card-hover"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-navy-50 text-navy-700 mb-5 transition-all duration-300 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:scale-110">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-navy-600 text-sm leading-relaxed mb-4">
                  {service.short}
                </p>
                <button
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:text-gold-600 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Why Choose Us ───────────────────── */
function WhyChooseUs({ reveal }: { reveal: (n: HTMLElement | null) => void }) {
  return (
    <section className="section-pad bg-cream-50">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <div ref={reveal} className="relative">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img
              src="https://images.pexels.com/photos/7495291/pexels-photo-7495291.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Diverse group of professionals having a collaborative meeting"
              className="w-full h-[460px] object-cover"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -top-5 -right-5 bg-gold-500 rounded-2xl p-5 shadow-lg rotate-3 hidden sm:block">
            <p className="text-3xl font-bold text-navy-950 font-serif">15</p>
            <p className="text-xs font-semibold text-navy-800 uppercase tracking-wide">
              Years of
              <br />
              Excellence
            </p>
          </div>
        </div>

        <div ref={reveal}>
          <span className="heading-eyebrow">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-5 leading-tight">
            A publishing partner who actually cares about your story
          </h2>
          <p className="text-navy-600 text-lg leading-relaxed mb-8">
            We built Quill &amp; Page for authors who want traditional quality
            without giving up their rights, royalties, or creative control.
          </p>

          <div className="space-y-5">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.title} className="flex gap-4">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-navy-50 text-navy-700 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 mb-1">
                      {badge.title}
                    </h3>
                    <p className="text-navy-600 text-sm leading-relaxed">
                      {badge.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Stats Section ───────────────────── */
function StatsSection({ reveal }: { reveal: (n: HTMLElement | null) => void }) {
  return (
    <section className="py-16 lg:py-20 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/8263072/pexels-photo-8263072.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container-x relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              ref={reveal}
              className="text-center"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gold-500/10 text-gold-400 mx-auto mb-4">
                <Icon className="w-7 h-7" />
              </div>
              <p className="text-4xl lg:text-5xl font-bold text-cream-50 font-serif mb-1">
                {stat.value}
              </p>
              <p className="text-cream-300/70 text-sm uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────── Featured Portfolio ───────────────────── */
function FeaturedPortfolio({ reveal }: { reveal: (n: HTMLElement | null) => void }) {
  const featured = books.slice(0, 4);
  return (
    <section className="section-pad bg-cream-100">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" ref={reveal}>
          <div>
            <span className="heading-eyebrow">Featured Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900">
              Books we are proud to have published
            </h2>
          </div>
          <button
            onClick={() => navigate('/portfolio')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-gold-600 transition-colors group"
          >
            View Full Portfolio
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((book, i) => (
            <div
              key={book.id}
              ref={reveal}
              className="group cursor-pointer"
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => navigate('/portfolio')}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg aspect-[3/4] mb-4">
                <img
                  src={book.image}
                  alt={book.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-cream-100 text-xs font-semibold uppercase tracking-wide">
                    {book.genre}
                  </span>
                </div>
              </div>
              <h3 className="font-serif font-bold text-navy-900 text-lg leading-tight">
                {book.title}
              </h3>
              <p className="text-navy-500 text-sm">{book.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── Testimonials Carousel ───────────────────── */
function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;

  const next = useCallback(() => setActive((a) => (a + 1) % count), [count]);
  const prev = useCallback(() => setActive((a) => (a - 1 + count) % count), [count]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[active];

  return (
    <section className="section-pad bg-burgundy-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-burgundy-700/30 rounded-full blur-3xl" />
      <div className="container-x relative z-10">
        <div className="text-center mb-12">
          <span className="heading-eyebrow !text-gold-400">Author Stories</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-cream-50">
            What our authors say
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-burgundy-900/60 backdrop-blur-sm rounded-2xl p-8 lg:p-12 border border-burgundy-700/50">
            <Quote className="w-10 h-10 text-gold-400 mb-6" fill="currentColor" />
            <p className="text-lg lg:text-xl text-cream-100 leading-relaxed mb-8 font-serif italic">
              “{t.quote}”
            </p>
            <div className="flex items-center gap-4">
              <img
                src={t.avatar}
                alt={t.alt}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-gold-400/50"
              />
              <div>
                <p className="font-bold text-cream-50">{t.name}</p>
                <p className="text-cream-300/70 text-sm">{t.role}</p>
                <div className="flex gap-0.5 mt-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-cream-200/20 text-cream-200 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? 'w-8 bg-gold-400'
                      : 'w-2 bg-cream-200/30 hover:bg-cream-200/50'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex items-center justify-center w-11 h-11 rounded-full border border-cream-200/20 text-cream-200 hover:bg-gold-500 hover:text-navy-950 hover:border-gold-500 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────── CTA Banner ───────────────────── */
function CtaBanner() {
  return (
    <section className="section-pad bg-cream-50">
      <div className="container-x">
        <div className="relative rounded-3xl bg-navy-900 overflow-hidden p-10 lg:p-16 text-center">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gold-500/15 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-burgundy-700/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-cream-50 mb-4">
              Ready to publish your book?
            </h2>
            <p className="text-cream-200/80 text-lg mb-8 leading-relaxed">
              Get a personalized quote within 48 hours. No obligation, no
              pressure — just a clear plan for your manuscript.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/contact')} className="btn-primary">
                Get a Free Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/faq')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border-2 border-cream-200/20 text-cream-100 font-semibold tracking-wide transition-all duration-300 hover:bg-cream-100 hover:text-navy-900"
              >
                Read FAQ
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-cream-300/60 text-sm">
              {['No obligation', 'Response in 48 hours', 'Keep 100% of your rights'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-gold-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
