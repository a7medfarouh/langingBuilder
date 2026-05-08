import { PageTemplate } from '../models/section.model';

export const PAGE_TEMPLATES: PageTemplate[] = [

  // ─── Template 1: SaaS Product
  {
    id: 'saas',
    name: 'SaaS Product',
    thumbnail: '🚀',
    sections: [
      {
        type: 'header',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#1a1a1a', padding: '0' },
        data: {
          logo: 'SaaSPro', logoImage: '',
          links: [
            { label: 'Features', url: '#features' },
            { label: 'Pricing',  url: '#pricing'  },
            { label: 'About',    url: '#about'    },
          ],
          ctaText: 'Start Free Trial', ctaLink: '#contact', sticky: true
        }
      },
      {
        type: 'hero',
        visible: true,
        style: { backgroundColor: '#0f172a', textColor: '#ffffff', padding: '120px 0' },
        data: {
          headline: 'Build Faster. Ship Smarter.',
          subheadline: 'The all-in-one platform that helps teams deliver great products.',
          ctaText: 'Get Started Free', ctaLink: '#contact',
          backgroundImage: ''
        }
      },
      {
        type: 'features',
        visible: true,
        style: { backgroundColor: '#f8fafc', textColor: '#1a1a1a', padding: '80px 0' },
        data: {
          title: 'Everything You Need',
          items: [
            { icon: '⚡', title: 'Lightning Fast',    description: 'Optimized for speed at every step of your workflow.' },
            { icon: '🔒', title: 'Enterprise Security', description: 'SOC2 compliant with end-to-end encryption.' },
            { icon: '📊', title: 'Advanced Analytics', description: 'Real-time insights to drive smarter decisions.' },
            { icon: '🔗', title: '100+ Integrations',  description: 'Connect with tools your team already loves.' },
          ]
        }
      },
      {
        type: 'about',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#1a1a1a', padding: '80px 0' },
        data: {
          title: 'Built for Modern Teams',
          description: 'We started SaaSPro to solve the problems we faced ourselves — too many tools, too little clarity. Today, thousands of teams use our platform to move faster and collaborate better.',
          image: ''
        }
      },
      {
        type: 'contact',
        visible: true,
        style: { backgroundColor: '#6366f1', textColor: '#ffffff', padding: '80px 0' },
        data: { title: 'Start Your Free Trial', email: 'hello@saaspro.com', phone: '+1 800 123 4567', showForm: true }
      },
      {
        type: 'footer',
        visible: true,
        style: { backgroundColor: '#0f172a', textColor: '#94a3b8', padding: '40px 0' },
        data: {
          companyName: 'SaaSPro',
          links: [{ label: 'Privacy', url: '#' }, { label: 'Terms', url: '#' }, { label: 'Blog', url: '#' }],
          copyright: '© 2025 SaaSPro. All rights reserved.'
        }
      }
    ]
  },

  // ─── Template 2: Agency
  {
    id: 'agency',
    name: 'Creative Agency',
    thumbnail: '🎨',
    sections: [
      {
        type: 'header',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#111827', padding: '0' },
        data: {
          logo: 'Studio', logoImage: '',
          links: [
            { label: 'Work',    url: '#work'    },
            { label: 'Services',url: '#services' },
            { label: 'Contact', url: '#contact'  },
          ],
          ctaText: 'Let\'s Talk', ctaLink: '#contact', sticky: true
        }
      },
      {
        type: 'hero',
        visible: true,
        style: { backgroundColor: '#fafafa', textColor: '#111827', padding: '120px 0' },
        data: {
          headline: 'We Design Experiences That Matter.',
          subheadline: 'Award-winning creative agency helping brands tell their story.',
          ctaText: 'View Our Work', ctaLink: '#work',
          backgroundImage: ''
        }
      },
      {
        type: 'features',
        visible: true,
        style: { backgroundColor: '#111827', textColor: '#ffffff', padding: '80px 0' },
        data: {
          title: 'Our Services',
          items: [
            { icon: '🎨', title: 'Brand Identity',  description: 'Logo, colors, typography — we craft your brand DNA.' },
            { icon: '💻', title: 'Web Design',       description: 'Beautiful, fast, conversion-optimized websites.' },
            { icon: '📱', title: 'Mobile Apps',      description: 'Native iOS & Android apps users love.' },
            { icon: '📣', title: 'Digital Marketing',description: 'SEO, social, and paid ads that drive real results.' },
          ]
        }
      },
      {
        type: 'about',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#111827', padding: '80px 0' },
        data: {
          title: 'A Team of Passionate Creatives',
          description: 'Founded in 2015, Studio has worked with over 200 clients across 30 countries. We believe great design isn\'t just about aesthetics — it\'s about solving real problems.',
          image: ''
        }
      },
      {
        type: 'contact',
        visible: true,
        style: { backgroundColor: '#f9fafb', textColor: '#111827', padding: '80px 0' },
        data: { title: 'Start a Project', email: 'hello@studio.com', phone: '+44 20 1234 5678', showForm: true }
      },
      {
        type: 'footer',
        visible: true,
        style: { backgroundColor: '#111827', textColor: '#9ca3af', padding: '40px 0' },
        data: {
          companyName: 'Studio®',
          links: [{ label: 'Privacy', url: '#' }, { label: 'Careers', url: '#' }],
          copyright: '© 2025 Studio. All rights reserved.'
        }
      }
    ]
  },

  // ─── Template 3: Restaurant
  {
    id: 'restaurant',
    name: 'Restaurant',
    thumbnail: '🍽️',
    sections: [
      {
        type: 'header',
        visible: true,
        style: { backgroundColor: '#1a0a00', textColor: '#f5e6c8', padding: '0' },
        data: {
          logo: 'Bella Vista', logoImage: '',
          links: [
            { label: 'Menu',     url: '#menu'     },
            { label: 'About',    url: '#about'    },
            { label: 'Location', url: '#contact'  },
          ],
          ctaText: 'Reserve a Table', ctaLink: '#contact', sticky: true
        }
      },
      {
        type: 'hero',
        visible: true,
        style: { backgroundColor: '#1a0a00', textColor: '#f5e6c8', padding: '120px 0' },
        data: {
          headline: 'A Taste of Italy in Every Bite.',
          subheadline: 'Fresh ingredients, family recipes, unforgettable moments.',
          ctaText: 'Reserve a Table', ctaLink: '#contact',
          backgroundImage: ''
        }
      },
      {
        type: 'features',
        visible: true,
        style: { backgroundColor: '#fff8f0', textColor: '#1a0a00', padding: '80px 0' },
        data: {
          title: 'Why Bella Vista?',
          items: [
            { icon: '🌿', title: 'Fresh Daily',       description: 'Ingredients sourced from local farms every morning.' },
            { icon: '👨‍🍳', title: 'Master Chefs',     description: 'Our chefs trained in the finest kitchens of Naples.' },
            { icon: '🍷', title: 'Curated Wine List', description: '200+ Italian wines to complement your meal.' },
            { icon: '🎵', title: 'Live Music',         description: 'Live jazz every Friday and Saturday evening.' },
          ]
        }
      },
      {
        type: 'about',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#1a0a00', padding: '80px 0' },
        data: {
          title: 'Our Story',
          description: 'Bella Vista opened its doors in 1998 with one mission: to bring the authentic flavors of Tuscany to your table. Three generations of the Rossi family continue that tradition today.',
          image: ''
        }
      },
      {
        type: 'contact',
        visible: true,
        style: { backgroundColor: '#1a0a00', textColor: '#f5e6c8', padding: '80px 0' },
        data: { title: 'Make a Reservation', email: 'info@bellavista.com', phone: '+1 212 555 0101', showForm: true }
      },
      {
        type: 'footer',
        visible: true,
        style: { backgroundColor: '#0d0500', textColor: '#a07850', padding: '40px 0' },
        data: {
          companyName: 'Bella Vista',
          links: [{ label: 'Menu', url: '#' }, { label: 'Gallery', url: '#' }, { label: 'Events', url: '#' }],
          copyright: '© 2025 Bella Vista Ristorante.'
        }
      }
    ]
  },

  // ─── Template 4: Portfolio
  {
    id: 'portfolio',
    name: 'Portfolio',
    thumbnail: '💼',
    sections: [
      {
        type: 'header',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#1a1a1a', padding: '0' },
        data: {
          logo: 'Ahmed.dev', logoImage: '',
          links: [
            { label: 'Work',    url: '#work'    },
            { label: 'About',   url: '#about'   },
            { label: 'Contact', url: '#contact' },
          ],
          ctaText: 'Hire Me', ctaLink: '#contact', sticky: true
        }
      },
      {
        type: 'hero',
        visible: true,
        style: { backgroundColor: '#fafafa', textColor: '#1a1a1a', padding: '120px 0' },
        data: {
          headline: 'Hi, I\'m Ahmed 👋\nFull-Stack Developer.',
          subheadline: 'I build fast, beautiful, and scalable web applications.',
          ctaText: 'See My Work', ctaLink: '#work',
          backgroundImage: ''
        }
      },
      {
        type: 'features',
        visible: true,
        style: { backgroundColor: '#f8fafc', textColor: '#1a1a1a', padding: '80px 0' },
        data: {
          title: 'What I Do',
          items: [
            { icon: '⚡', title: 'Angular & React', description: 'Modern SPAs with clean architecture and great UX.' },
            { icon: '🔧', title: 'Node.js & APIs',  description: 'Scalable REST and GraphQL APIs built to last.' },
            { icon: '☁️', title: 'Cloud & DevOps',  description: 'AWS, Docker, CI/CD pipelines for smooth deployments.' },
            { icon: '🎨', title: 'UI/UX Design',    description: 'Figma designs that users actually enjoy using.' },
          ]
        }
      },
      {
        type: 'about',
        visible: true,
        style: { backgroundColor: '#ffffff', textColor: '#1a1a1a', padding: '80px 0' },
        data: {
          title: 'About Me',
          description: 'I\'m a full-stack developer with 5+ years of experience building products for startups and enterprises. I love clean code, great design, and solving hard problems.',
          image: ''
        }
      },
      {
        type: 'contact',
        visible: true,
        style: { backgroundColor: '#6366f1', textColor: '#ffffff', padding: '80px 0' },
        data: { title: 'Let\'s Work Together', email: 'ahmed@dev.com', phone: '+20 100 000 0000', showForm: true }
      },
      {
        type: 'footer',
        visible: true,
        style: { backgroundColor: '#1a1a1a', textColor: '#9ca3af', padding: '40px 0' },
        data: {
          companyName: 'Ahmed.dev',
          links: [{ label: 'GitHub', url: '#' }, { label: 'LinkedIn', url: '#' }, { label: 'Twitter', url: '#' }],
          copyright: '© 2025 Ahmed. Built with ❤️'
        }
      }
    ]
  }
];
