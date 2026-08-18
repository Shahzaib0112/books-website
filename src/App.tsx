import { useEffect } from 'react';
import { useRoute } from '@/lib/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import About from '@/pages/About';
import Portfolio from '@/pages/Portfolio';
import Testimonials from '@/pages/Testimonials';
import Blog from '@/pages/Blog';
import FAQ from '@/pages/FAQ';
import Contact from '@/pages/Contact';

const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Quill & Page Publishing | Turn Your Manuscript Into a Published Book',
    description:
      'Full-service book publishing: editing, ghostwriting, cover design, formatting, global distribution, and marketing. You keep 100% of your rights and royalties.',
  },
  '/services': {
    title: 'Our Services | Quill & Page Publishing',
    description:
      'Professional editing, ghostwriting, cover design, formatting, publishing, distribution, and marketing — everything you need to publish your book.',
  },
  '/about': {
    title: 'About Us | Quill & Page Publishing',
    description:
      'Founded in 2011, Quill & Page has helped 1,800+ authors publish 2,400+ books worldwide. Learn our story, mission, and team.',
  },
  '/portfolio': {
    title: 'Portfolio | Quill & Page Publishing',
    description:
      'Browse a selection of book covers from authors we have published across fiction, non-fiction, memoir, poetry, and more.',
  },
  '/testimonials': {
    title: 'Testimonials | Quill & Page Publishing',
    description:
      'Read what 1,200+ authors say about working with Quill & Page — from first draft to published book.',
  },
  '/blog': {
    title: 'Blog & Insights | Quill & Page Publishing',
    description:
      'Practical advice on writing, publishing, and marketing from the editors and marketers who do it every day.',
  },
  '/faq': {
    title: 'FAQ | Quill & Page Publishing',
    description:
      'Answers to common questions about our publishing process, pricing, timelines, rights, and royalties.',
  },
  '/contact': {
    title: 'Contact Us | Quill & Page Publishing',
    description:
      'Get a free, personalized publishing quote within 48 hours. Tell us about your manuscript and we will build a plan for you.',
  },
};

function App() {
  const route = useRoute();

  useEffect(() => {
    const meta = pageMeta[route] || pageMeta['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
  }, [route]);

  const renderPage = () => {
    if (route === '/') return <Home />;
    if (route.startsWith('/services')) return <Services />;
    if (route.startsWith('/about')) return <About />;
    if (route.startsWith('/portfolio')) return <Portfolio />;
    if (route.startsWith('/testimonials')) return <Testimonials />;
    if (route.startsWith('/blog')) return <Blog />;
    if (route.startsWith('/faq')) return <FAQ />;
    if (route.startsWith('/contact')) return <Contact />;
    return <Home />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream-100">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
