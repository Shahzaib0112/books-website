import { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, Check } from 'lucide-react';
import { services } from '@/data/site';
import { useScrollReveal } from '@/lib/router';
import PageHero from '@/components/PageHero';

export default function Contact() {
  const reveal = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', service: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's publish your book"
        subtitle="Tell us about your manuscript and get a personalized quote within 48 hours. No obligation, no pressure."
        breadcrumb="Contact"
      />

      <section className="section-pad bg-cream-100">
        <div className="container-x grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3" ref={reveal}>
            <div className="bg-white rounded-2xl p-8 lg:p-10 border border-navy-100 shadow-sm">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">
                Get your free quote
              </h2>
              <p className="text-navy-600 mb-8">
                Fill out the form below and we will get back to you within 48
                hours with a tailored publishing plan.
              </p>

              {submitted && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6">
                  <Check className="w-5 h-5 shrink-0" />
                  <p className="text-sm font-medium">
                    Thank you! Your message has been sent. We will be in touch
                    within 48 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="input-field"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Full Package">Full Publishing Package</option>
                      <option value="Not Sure">Not Sure Yet</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy-800 mb-2">
                    Tell us about your book *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="What genre is your book? What stage are you at? What are your goals?"
                    className="input-field resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
                <p className="text-xs text-navy-500 text-center">
                  By submitting, you agree to our Privacy Policy. We will never
                  share your information.
                </p>
              </form>
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-6" ref={reveal}>
            {/* Contact details */}
            <div className="bg-navy-900 rounded-2xl p-8 text-cream-100">
              <h3 className="text-xl font-bold text-cream-50 mb-6">
                Business Information
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-cream-50 mb-1">Address</p>
                    <p className="text-cream-200/70 text-sm leading-relaxed">
                      512 Literary Avenue, Suite 200
                      <br />
                      Austin, TX 78701
                    </p>
                  </div>
                </li>
                <li>
                  <a href="tel:+18005551234" className="flex items-start gap-4 group">
                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-cream-50 mb-1">Phone</p>
                      <p className="text-cream-200/70 text-sm group-hover:text-gold-400 transition-colors">
                        (800) 555-1234
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@quillandpage.com" className="flex items-start gap-4 group">
                    <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-cream-50 mb-1">Email</p>
                      <p className="text-cream-200/70 text-sm group-hover:text-gold-400 transition-colors">
                        hello@quillandpage.com
                      </p>
                    </div>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-cream-50 mb-1">Office Hours</p>
                    <p className="text-cream-200/70 text-sm">
                      Mon – Fri: 9:00 AM – 6:00 PM CST
                      <br />
                      Sat: 10:00 AM – 2:00 PM CST
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden border border-navy-100 shadow-sm">
              <div className="relative h-64 bg-navy-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-100 to-cream-200" />
                {/* Stylized map */}
                <div className="relative z-10 text-center">
                  <span className="flex items-center justify-center w-16 h-16 rounded-full bg-burgundy-600 text-cream-50 mx-auto mb-3 animate-pulse-soft">
                    <MapPin className="w-8 h-8" />
                  </span>
                  <p className="font-semibold text-navy-800">Austin, Texas</p>
                  <p className="text-sm text-navy-500">512 Literary Avenue</p>
                </div>
                {/* Grid lines */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'linear-gradient(to right, #243359 1px, transparent 1px), linear-gradient(to bottom, #243359 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
