import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function Services() {
  const reveal = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Full-service publishing, end to end"
        subtitle="Six complete services that take your book from manuscript to marketplace. Pick what you need or combine them into a custom package."
        breadcrumb="Services"
      />

      {/* Services List */}
      <section className="section-pad bg-cream-100">
        <div className="container-x space-y-20">
          {services.map((service, i) => {
            const Icon = service.icon;
            const reversed = i % 2 === 1;
            return (
              <div
                key={service.slug}
                ref={reveal}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  reversed ? 'lg:[direction:rtl]' : ''
                }`}
              >
                <div className={`lg:[direction:ltr] ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-gold-500 text-navy-950">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
                      0{i + 1}
                    </span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-navy-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-green-100 text-green-600 shrink-0 mt-0.5">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span className="text-navy-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3">
                    <button onClick={() => navigate('/contact')} className="btn-primary !py-3 text-sm">
                      Get Started
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate('/contact')}
                      className="btn-ghost text-sm"
                    >
                      Learn More
                    </button>
                  </div>
                </div>

                <div className={`lg:[direction:ltr] ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                    <img
                      src={serviceImages[service.slug] || serviceImages.default}
                      alt={`${service.title} service illustration`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-navy-950/40 to-transparent" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream-50">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            Not sure which services you need?
          </h2>
          <p className="text-navy-600 text-lg mb-8">
            Book a free consultation and we will recommend the right package for
            your manuscript, genre, and goals.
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

const serviceImages: Record<string, string> = {
  editing: 'https://images.pexels.com/photos/46275/pexels-photo-46275.jpeg?auto=compress&cs=tinysrgb&w=900',
  ghostwriting: 'https://images.pexels.com/photos/9572418/pexels-photo-9572418.jpeg?auto=compress&cs=tinysrgb&w=900',
  'cover-design': 'https://images.pexels.com/photos/3309963/pexels-photo-3309963.jpeg?auto=compress&cs=tinysrgb&w=900',
  formatting: 'https://images.pexels.com/photos/261821/pexels-photo-261821.jpeg?auto=compress&cs=tinysrgb&w=900',
  'publishing-distribution': 'https://images.pexels.com/photos/8263076/pexels-photo-8263076.jpeg?auto=compress&cs=tinysrgb&w=900',
  marketing: 'https://images.pexels.com/photos/8036328/pexels-photo-8036328.jpeg?auto=compress&cs=tinysrgb&w=900',
  default: 'https://images.pexels.com/photos/261956/pexels-photo-261956.jpeg?auto=compress&cs=tinysrgb&w=900',
};
