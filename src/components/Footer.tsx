import {
  BookMarked,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { navItems } from '@/data/site';
import { navigate } from '@/lib/router';

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-cream-200">
      {/* Newsletter */}
      <div className="border-b border-navy-800">
        <div className="container-x py-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-md">
            <h3 className="text-2xl font-bold text-cream-50 mb-2">
              Get publishing insights in your inbox
            </h3>
            <p className="text-navy-300 text-sm leading-relaxed">
              Monthly tips on writing, publishing, and marketing — written for
              authors, by editors. No spam, unsubscribe anytime.
            </p>
          </div>
          <form
            className="flex w-full max-w-md gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-3.5 rounded-full bg-navy-800 border border-navy-700 text-cream-100 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
            />
            <button type="submit" className="btn-primary !py-3.5">
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-x py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-5">
            <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-800 text-gold-400">
              <BookMarked className="w-5 h-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold text-cream-50">
                Quill &amp; Page
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gold-500 font-medium">
                Publishing
              </span>
            </span>
          </div>
          <p className="text-navy-300 text-sm leading-relaxed mb-6">
            Turning manuscripts into beautifully published books since 2011.
            Full-service publishing with a personal touch.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Facebook, label: 'Facebook' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Linkedin, label: 'LinkedIn' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-navy-800 text-cream-300 hover:bg-gold-500 hover:text-navy-950 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream-50 mb-5">
            Explore
          </h4>
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <button
                  onClick={() => navigate(item.path)}
                  className="text-navy-300 text-sm hover:text-gold-400 transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream-50 mb-5">
            Services
          </h4>
          <ul className="space-y-3">
            {[
              'Editing',
              'Ghostwriting',
              'Cover Design',
              'Formatting',
              'Publishing',
              'Marketing',
            ].map((s) => (
              <li key={s}>
                <button
                  onClick={() => navigate('/services')}
                  className="text-navy-300 text-sm hover:text-gold-400 transition-colors"
                >
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-cream-50 mb-5">
            Get in Touch
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold-500 mt-0.5 shrink-0" />
              <span className="text-navy-300 text-sm leading-relaxed">
                512 Literary Avenue, Suite 200
                <br />
                Austin, TX 78701
              </span>
            </li>
            <li>
              <a
                href="tel:+18005551234"
                className="flex items-center gap-3 text-navy-300 text-sm hover:text-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-500 shrink-0" />
                (800) 555-1234
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@quillandpage.com"
                className="flex items-center gap-3 text-navy-300 text-sm hover:text-gold-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-500 shrink-0" />
                hello@quillandpage.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-navy-400 text-xs">
            © {new Date().getFullYear()} Quill &amp; Page Publishing. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-navy-400 text-xs">
            <a href="#" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-gold-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
