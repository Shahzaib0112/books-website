import {
  PenLine,
  BookOpen,
  Palette,
  LayoutTemplate,
  Globe,
  Megaphone,
  Sparkles,
  ShieldCheck,
  Clock,
  Heart,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  features: string[];
}

export const services: Service[] = [
  {
    slug: 'editing',
    icon: PenLine,
    title: 'Editing',
    short: 'Developmental, line, and copy editing to polish every sentence.',
    description:
      'Our seasoned editors refine your manuscript at every level — from big-picture structure and pacing to line-level clarity and grammatical precision. We preserve your voice while elevating the prose.',
    features: [
      'Developmental editing for story structure',
      'Line editing for flow and tone',
      'Copy editing for grammar and consistency',
      'Final proofread before publication',
    ],
  },
  {
    slug: 'ghostwriting',
    icon: BookOpen,
    title: 'Ghostwriting',
    short: 'Transform your ideas into a complete, compelling manuscript.',
    description:
      'Whether you have a rough outline or just a concept, our professional ghostwriters craft a full manuscript in your voice. Collaborative interviews, chapter-by-chapter drafts, and unlimited revisions until you are thrilled.',
    features: [
      'Concept and outline development',
      'Chapter-by-chapter drafting',
      'Voice and tone matching',
      'Unlimited revision rounds',
    ],
  },
  {
    slug: 'cover-design',
    icon: Palette,
    title: 'Cover Design',
    short: 'Custom, market-ready covers that make readers stop and look.',
    description:
      'A great cover sells books. Our award-winning designers create striking, genre-appropriate covers tested against bestsellers — so your book stands out on any shelf, physical or digital.',
    features: [
      'Multiple original design concepts',
      'Genre and market research',
      'Typography and color psychology',
      'Print and eBook formats included',
    ],
  },
  {
    slug: 'formatting',
    icon: LayoutTemplate,
    title: 'Formatting',
    short: 'Professional interior layout for print and eBook formats.',
    description:
      'We handle the technical details — typesetting, chapter headers, drop caps, margins, and navigation — so your interior looks as polished as a traditional publisher’s, across every format.',
    features: [
      'Print-ready PDF typesetting',
      'ePub and MOBI conversion',
      'Custom chapter designs',
      'Accessible, reflowable layouts',
    ],
  },
  {
    slug: 'publishing-distribution',
    icon: Globe,
    title: 'Publishing & Distribution',
    short: 'Global distribution to 40,000+ retailers and online stores.',
    description:
      'We publish your book worldwide — Amazon, Barnes & Noble, Apple Books, Kobo, and thousands of independent retailers. You keep 100% of your rights and royalties.',
    features: [
      'ISBN assignment and registration',
      'Worldwide retail distribution',
      'Print-on-demand and inventory options',
      'You retain all rights and royalties',
    ],
  },
  {
    slug: 'marketing',
    icon: Megaphone,
    title: 'Marketing',
    short: 'Launch campaigns and ongoing promotion that drive sales.',
    description:
      'From pre-launch buzz to long-term discoverability, we build a marketing plan tailored to your genre and goals — including media outreach, email sequences, and Amazon optimization.',
    features: [
      'Launch campaign strategy',
      'Amazon SEO and ads management',
      'Press releases and media outreach',
      'Social media content kits',
    ],
  },
];

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  image: string;
  alt: string;
}

export const books: Book[] = [
  {
    id: 1,
    title: 'The Lighthouse Keeper',
    author: 'Eleanor Vance',
    genre: 'Literary Fiction',
    image: 'https://images.pexels.com/photos/3309963/pexels-photo-3309963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Book cover with striking orange abstract design on black background',
  },
  {
    id: 2,
    title: 'Whispers of the Past',
    author: 'Marcus Bellweather',
    genre: 'Historical Fiction',
    image: 'https://images.pexels.com/photos/15871641/pexels-photo-15871641.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cozy bookstore display with warm lighting',
  },
  {
    id: 3,
    title: 'Beneath the Surface',
    author: 'Priya Sharma',
    genre: 'Mystery',
    image: 'https://images.pexels.com/photos/32166703/pexels-photo-32166703.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stacked books with orange cover in dim lighting',
  },
  {
    id: 4,
    title: 'The Garden of Remembrance',
    author: 'James Whitfield',
    genre: 'Memoir',
    image: 'https://images.pexels.com/photos/8519099/pexels-photo-8519099.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Paper boat with flowers on stack of books',
  },
  {
    id: 5,
    title: 'Silent Currents',
    author: 'Amara Okafor',
    genre: 'Literary Fiction',
    image: 'https://images.pexels.com/photos/18186540/pexels-photo-18186540.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Books and vase with yellow flowers on white table',
  },
  {
    id: 6,
    title: 'The Cartographer’s Daughter',
    author: 'Henrik Larsen',
    genre: 'Historical Fiction',
    image: 'https://images.pexels.com/photos/4245021/pexels-photo-4245021.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Person selecting a book from a wooden bookshelf',
  },
  {
    id: 7,
    title: 'Fragments of Light',
    author: 'Sofia Mendez',
    genre: 'Poetry',
    image: 'https://images.pexels.com/photos/11427276/pexels-photo-11427276.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Artistic arrangement of books hanging indoors',
  },
  {
    id: 8,
    title: 'The Last Verdict',
    author: 'Daniel Cohen',
    genre: 'Mystery',
    image: 'https://images.pexels.com/photos/14543178/pexels-photo-14543178.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stack of design and media books on a shelf',
  },
  {
    id: 9,
    title: 'Letters to Tomorrow',
    author: 'Greta Nilsson',
    genre: 'Memoir',
    image: 'https://images.pexels.com/photos/13776973/pexels-photo-13776973.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Book titled Uyanis on a desk with marker',
  },
  {
    id: 10,
    title: 'The River Between Us',
    author: 'Kwame Asante',
    genre: 'Literary Fiction',
    image: 'https://images.pexels.com/photos/19969897/pexels-photo-19969897.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Collection of vintage books with unique cover art',
  },
  {
    id: 11,
    title: 'Northern Skies',
    author: 'Astrid Berg',
    genre: 'Poetry',
    image: 'https://images.pexels.com/photos/11707353/pexels-photo-11707353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Books wrapped with twine and a pink rose',
  },
  {
    id: 12,
    title: 'The Weight of Water',
    author: 'Tomás Rivera',
    genre: 'Historical Fiction',
    image: 'https://images.pexels.com/photos/1050736/pexels-photo-1050736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Person holding a book with illustrated cover',
  },
];

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
  alt: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Debut Author, "The Lighthouse Keeper"',
    rating: 5,
    quote:
      'From a rough draft to a published book on Amazon — the team guided me through every step. My editor understood my vision better than I did, and the cover design exceeded every expectation.',
    avatar: 'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Portrait of a professional woman with glasses',
  },
  {
    id: 2,
    name: 'James Whitfield',
    role: 'Memoirist, "The Garden of Remembrance"',
    rating: 5,
    quote:
      'I had been trying to tell this story for ten years. Their ghostwriter captured my mother’s voice perfectly. The day I held the printed book, I cried. Worth every penny.',
    avatar: 'https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Portrait of a young man in a black blazer',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Mystery Novelist, "Beneath the Surface"',
    rating: 5,
    quote:
      'The marketing team got my book to #3 in its Amazon category in the first week. Their Amazon ads strategy alone paid for the entire publishing package within two months.',
    avatar: 'https://images.pexels.com/photos/38740728/pexels-photo-38740728.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Portrait of a confident businessman',
  },
  {
    id: 4,
    name: 'Marcus Bellweather',
    role: 'Historical Fiction, "Whispers of the Past"',
    rating: 5,
    quote:
      'As a first-time author, I was terrified of the process. They made it feel like a partnership, not a transaction. Every question was answered, every concern addressed.',
    avatar: 'https://images.pexels.com/photos/33136738/pexels-photo-33136738.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Black and white portrait of a pensive man',
  },
  {
    id: 5,
    name: 'Sofia Mendez',
    role: 'Poet, "Fragments of Light"',
    rating: 5,
    quote:
      'Poetry is hard to format, harder to market. They handled both beautifully. The interior design is a work of art in itself — my readers constantly compliment it.',
    avatar: 'https://images.pexels.com/photos/37273005/pexels-photo-37273005.png?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Portrait of a professional photographer with camera',
  },
  {
    id: 6,
    name: 'Henrik Larsen',
    role: 'Historical Fiction, "The Cartographer’s Daughter"',
    rating: 5,
    quote:
      'The distribution reach is incredible — my book is in bookstores I never dreamed of. The royalty reports are transparent and I actually understand where my sales come from.',
    avatar: 'https://images.pexels.com/photos/10836222/pexels-photo-10836222.jpeg?auto=compress&cs=tinysrgb&h=200&w=200',
    alt: 'Moody grayscale portrait of a man',
  },
];

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  alt: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'How to Prepare Your Manuscript for Professional Editing',
    excerpt:
      'Before your editor touches a single word, there are practical steps you can take to save time, reduce costs, and get the most out of the editorial relationship.',
    date: 'August 12, 2026',
    category: 'Writing Tips',
    image: 'https://images.pexels.com/photos/9572404/pexels-photo-9572404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cozy workspace with typewriter and open books',
    readTime: '6 min read',
  },
  {
    id: 2,
    title: 'Self-Publishing vs. Traditional Publishing: A 2026 Guide',
    excerpt:
      'The landscape has shifted dramatically. We break down the real numbers — royalties, timelines, control, and reach — so you can make an informed choice.',
    date: 'August 5, 2026',
    category: 'Publishing',
    image: 'https://images.pexels.com/photos/8263076/pexels-photo-8263076.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Neat stack of hardcover books on a bookshelf',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'The Psychology of Book Cover Design',
    excerpt:
      'Why do readers pick up some books and scroll past others? It is not random — it is visual psychology. Here is what your cover communicates before a single word is read.',
    date: 'July 28, 2026',
    category: 'Design',
    image: 'https://images.pexels.com/photos/3309963/pexels-photo-3309963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Stylish book cover with orange abstract design',
    readTime: '5 min read',
  },
  {
    id: 4,
    title: 'Marketing Your Book Before It Is Published',
    excerpt:
      'The biggest mistake first-time authors make is waiting until launch to think about marketing. Here is the pre-launch timeline that builds real momentum.',
    date: 'July 20, 2026',
    category: 'Marketing',
    image: 'https://images.pexels.com/photos/8036328/pexels-photo-8036328.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Person typing on laptop in cozy workspace with books',
    readTime: '7 min read',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'How long does the publishing process take from start to finish?',
    answer:
      'A typical timeline is 4–6 months from manuscript submission to published book. Editing takes 4–8 weeks depending on length and scope, cover design 2–3 weeks, formatting 1–2 weeks, and distribution setup 2–3 weeks. Expedited options are available.',
  },
  {
    question: 'Do I keep the rights to my book?',
    answer:
      'Absolutely. You retain 100% of your copyright, intellectual property, and all subsidiary rights (film, audio, translation). We are a service-based publisher — we help you publish, we do not own your work.',
  },
  {
    question: 'What royalties do I earn on each sale?',
    answer:
      'You keep 100% of the royalties your book earns through distribution. We charge a flat service fee upfront, not a percentage of your sales. Royalty rates vary by retailer (typically 35–70% on Amazon) and are paid directly to you.',
  },
  {
    question: 'How much does it cost to publish a book?',
    answer:
      'Packages start at $1,499 for a foundational publishing package (formatting + distribution + cover design) and range up to $7,999 for a full-service package including ghostwriting, premium editing, and a 3-month marketing campaign. Custom quotes are available.',
  },
  {
    question: 'Can I publish if my manuscript is not finished yet?',
    answer:
      'Yes. Many of our clients come to us with a partial draft or even just an idea. Our ghostwriting and developmental editing services are designed to take you from any stage to a finished, publishable manuscript.',
  },
  {
    question: 'Where will my book be available for sale?',
    answer:
      'Your book will be distributed to 40,000+ retailers worldwide, including Amazon, Barnes & Noble, Apple Books, Kobo, Google Play Books, and thousands of independent bookstores through our print-on-demand network.',
  },
  {
    question: 'Do you work with all genres?',
    answer:
      'We work with fiction, non-fiction, memoir, poetry, children’s books, academic, and business books. Our editor and designer roster includes genre specialists, so your book is matched with professionals who understand your category.',
  },
  {
    question: 'What if I am not happy with the editing or cover design?',
    answer:
      'Every service includes revision rounds. Editing includes two full revision cycles, and cover design includes three concept rounds plus unlimited minor tweaks. If you are still not satisfied, we will assign a new editor or designer at no additional cost.',
  },
  {
    question: 'Can I see samples of your previous work?',
    answer:
      'Yes. Visit our Portfolio page for a selection of published covers, and we can provide sample editing reports and interior layouts on request during your free consultation.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Click "Get a Free Quote" anywhere on the site, fill out the short form, and you will receive a personalized proposal within 48 hours — including a recommended service package, timeline, and fixed price. No obligation.',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
}

export const team: TeamMember[] = [
  {
    name: 'Eleanor Hartwell',
    role: 'Founder & Publisher-in-Chief',
    bio: 'Twenty years in traditional publishing, formerly at Penguin and HarperCollins. Eleanor founded the company to give authors the quality of traditional publishing without losing their rights.',
    image: 'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    alt: 'Portrait of a professional woman with glasses',
  },
  {
    name: 'David Okonkwo',
    role: 'Lead Editor',
    bio: 'Award-winning editor with a decade at a Big Five publisher. David has edited over 200 books across fiction and non-fiction, including three New York Times bestsellers.',
    image: 'https://images.pexels.com/photos/5308640/pexels-photo-5308640.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    alt: 'Portrait of a young man in a black blazer',
  },
  {
    name: 'Mira Castellano',
    role: 'Creative Director, Cover Design',
    bio: 'Former art director at a major design studio. Mira’s covers have been featured in the Book Cover Archive and recognized by the AIGA for editorial design excellence.',
    image: 'https://images.pexels.com/photos/37273005/pexels-photo-37273005.png?auto=compress&cs=tinysrgb&h=400&w=400',
    alt: 'Portrait of a professional photographer with camera',
  },
  {
    name: 'Thomas Greer',
    role: 'Head of Marketing',
    bio: 'Built and led marketing at two successful indie publishers. Thomas specializes in Amazon optimization, launch strategy, and helping first-time authors find their first readers.',
    image: 'https://images.pexels.com/photos/38740728/pexels-photo-38740728.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
    alt: 'Portrait of a confident businessman',
  },
];

export interface NavItem {
  label: string;
  path: string;
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export interface Stat {
  icon: LucideIcon;
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { icon: BookOpen, value: '2,400+', label: 'Books Published' },
  { icon: Heart, value: '1,800+', label: 'Authors Served' },
  { icon: Clock, value: '15', label: 'Years in Business' },
  { icon: Sparkles, value: '40+', label: 'Industry Awards' },
];

export interface TrustBadge {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const trustBadges: TrustBadge[] = [
  {
    icon: ShieldCheck,
    title: 'You Keep 100% of Your Rights',
    text: 'Unlike traditional publishers, we never take ownership of your intellectual property. Your story stays yours — forever.',
  },
  {
    icon: Sparkles,
    title: 'Industry-Experienced Team',
    text: 'Our editors and designers come from Penguin, HarperCollins, and major design studios. Traditional quality, indie freedom.',
  },
  {
    icon: Globe,
    title: 'Global Distribution Network',
    text: 'Your book reaches 40,000+ retailers in over 150 countries, including Amazon, Barnes & Noble, and Apple Books.',
  },
  {
    icon: Heart,
    title: 'Personal Author Support',
    text: 'A dedicated project manager guides you from manuscript to launch. You are never handed off to a support ticket system.',
  },
];
