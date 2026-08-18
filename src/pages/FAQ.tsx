import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { faqs } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function FAQ() {
  const reveal = useScrollReveal();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        subtitle="Everything you need to know about our publishing process, pricing, and timelines. Still have questions? We are a message away."
        breadcrumb="FAQ"
      />

      <section className="section-pad bg-cream-100">
        <div className="container-x max-w-3xl">
          <div className="space-y-4" ref={reveal}>
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`bg-white rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-gold-300 shadow-md'
                      : 'border-navy-100 hover:border-navy-200'
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-navy-900 text-lg">
                      {faq.question}
                    </span>
                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-gold-500 text-navy-950 rotate-180'
                          : 'bg-navy-50 text-navy-600'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out ${
                      isOpen ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <p className="px-6 pb-6 text-navy-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Still have questions */}
          <div className="mt-12 text-center p-10 bg-navy-900 rounded-2xl">
            <h2 className="text-2xl font-bold text-cream-50 mb-3">
              Still have questions?
            </h2>
            <p className="text-cream-200/70 mb-6">
              Our team is happy to answer any questions about your specific
              project. Reach out and we will respond within 48 hours.
            </p>
            <button onClick={() => navigate('/contact')} className="btn-primary">
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
