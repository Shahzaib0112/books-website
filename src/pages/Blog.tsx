import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { blogPosts } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function Blog() {
  const reveal = useScrollReveal();
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero
        eyebrow="Blog & Insights"
        title="Publishing insights for authors"
        subtitle="Practical advice on writing, publishing, and marketing — from the editors and marketers who do it every day."
        breadcrumb="Blog"
      />

      <section className="section-pad bg-cream-100">
        <div className="container-x">
          {/* Featured Post */}
          <div
            ref={reveal}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16 bg-white rounded-2xl overflow-hidden border border-navy-100 card-hover cursor-pointer"
            onClick={() => navigate('/blog')}
          >
            <div className="relative overflow-hidden aspect-[16/10] lg:aspect-auto">
              <img
                src={featured.image}
                alt={featured.alt}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 bg-gold-500 text-navy-950 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
                Featured
              </span>
            </div>
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-navy-500 mb-4">
                <span className="font-semibold text-gold-700">
                  {featured.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-navy-900 mb-4 leading-tight">
                {featured.title}
              </h2>
              <p className="text-navy-600 leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700">
                Read Article
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <div
                key={post.id}
                ref={reveal}
                className="group bg-white rounded-2xl overflow-hidden border border-navy-100 card-hover cursor-pointer"
                style={{ transitionDelay: `${i * 80}ms` }}
                onClick={() => navigate('/blog')}
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-cream-50/95 text-navy-800 text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-navy-500 mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy-900 mb-2 leading-tight group-hover:text-gold-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-navy-600 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
                    Read More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-16 text-center max-w-xl mx-auto p-10 bg-navy-900 rounded-2xl">
            <h3 className="text-2xl font-bold text-cream-50 mb-3">
              Never miss a post
            </h3>
            <p className="text-cream-200/70 mb-6">
              Get publishing insights delivered monthly. No spam, just useful
              advice for authors.
            </p>
            <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-5 py-3 rounded-full bg-navy-800 border border-navy-700 text-cream-100 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
