import { ArrowRight, Target, Eye, Heart } from 'lucide-react';
import { team, stats } from '@/data/site';
import { navigate, useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function About() {
  const reveal = useScrollReveal();

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built by publishers, for authors"
        subtitle="We started Quill & Page to give authors what traditional publishers could not: professional quality, total creative control, and fair royalties."
        breadcrumb="About"
      />

      {/* Story */}
      <section className="section-pad bg-cream-100">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <div ref={reveal} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.pexels.com/photos/13278839/pexels-photo-13278839.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Warmly lit library interior with shelves full of books"
                className="w-full h-[460px] object-cover"
              />
            </div>
          </div>
          <div ref={reveal}>
            <span className="heading-eyebrow">Our Story</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-900 mb-5 leading-tight">
              Fifteen years of turning manuscripts into books
            </h2>
            <div className="space-y-4 text-navy-600 text-lg leading-relaxed">
              <p>
                Quill &amp; Page was founded in 2011 by Eleanor Hartwell, a
                veteran editor who had spent over a decade at Penguin and
                HarperCollins. She watched talented authors get squeezed by
                contracts that took their rights, their royalties, and too
                often their creative voice.
              </p>
              <p>
                So she built something different — a publishing house that
                charges a fair, transparent fee for professional work, and lets
                the author keep everything else. No rights grabs, no royalty
                splits, no gatekeeping.
              </p>
              <p>
                Today, our team of editors, designers, and marketers has helped
                over 1,800 authors publish 2,400+ books across 40+ countries.
                Every one of those authors owns their work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="section-pad bg-cream-50">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-14" ref={reveal}>
            <span className="heading-eyebrow">What Drives Us</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-900">
              Our mission, vision, and values
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: 'Mission',
                text: 'To give every author access to professional publishing without surrendering their rights, royalties, or creative control.',
              },
              {
                icon: Eye,
                title: 'Vision',
                text: 'A publishing industry where authors are partners, not products — where quality and fairness are not mutually exclusive.',
              },
              {
                icon: Heart,
                title: 'Values',
                text: 'Transparency in pricing, respect for the author’s voice, and an unwavering commitment to quality at every stage.',
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  ref={reveal}
                  className="bg-white rounded-2xl p-8 border border-navy-100 card-hover"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-navy-50 text-navy-700 mb-5">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-navy-600 leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 lg:py-20 bg-navy-900">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Team */}
      <section className="section-pad bg-cream-100">
        <div className="container-x">
          <div className="text-center max-w-2xl mx-auto mb-14" ref={reveal}>
            <span className="heading-eyebrow">Meet the Team</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy-900">
              The people behind your published book
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div
                key={member.name}
                ref={reveal}
                className="text-center"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-5 aspect-square shadow-lg group">
                  <img
                    src={member.image}
                    alt={member.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                </div>
                <h3 className="font-serif text-lg font-bold text-navy-900">
                  {member.name}
                </h3>
                <p className="text-gold-700 text-sm font-semibold mb-3">
                  {member.role}
                </p>
                <p className="text-navy-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-cream-50">
        <div className="container-x text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">
            Want to work with us?
          </h2>
          <p className="text-navy-600 text-lg mb-8">
            Get a free, personalized quote for your manuscript today.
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
