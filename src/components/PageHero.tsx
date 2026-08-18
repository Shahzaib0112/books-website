import { BookMarked } from 'lucide-react';
import { navigate } from '@/lib/router';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 bg-navy-900 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-burgundy-700 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
      </div>

      <div className="container-x relative z-10 text-center max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-2 text-cream-300/70 text-sm mb-6">
          <button
            onClick={() => navigate('/')}
            className="hover:text-gold-400 transition-colors"
          >
            Home
          </button>
          <span className="text-gold-500">/</span>
          <span className="text-gold-400">{breadcrumb}</span>
        </div>

        {eyebrow && (
          <span className="heading-eyebrow !text-gold-400">{eyebrow}</span>
        )}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream-50 leading-[1.1] mb-6">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-cream-200/80 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function BrandMark() {
  return (
    <div className="flex items-center justify-center gap-2.5 mb-8">
      <span className="flex items-center justify-center w-12 h-12 rounded-lg bg-navy-800 text-gold-400">
        <BookMarked className="w-6 h-6" />
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="font-serif text-xl font-bold text-navy-900">
          Quill &amp; Page
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-gold-600 font-medium">
          Publishing
        </span>
      </span>
    </div>
  );
}
