import {
  FiGlobe,
  FiLayout,
  FiServer,
  FiCode,
  FiPenTool,
  FiShare2,
  FiCpu,
  FiTrendingUp,
  FiTool,
  FiUploadCloud,
} from 'react-icons/fi';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'contact', label: 'Contact' },
];

export const COMPANY = {
  name: 'Avenix Technology',
  shortName: 'Avenix',
  tagline: 'Transforming Ideas into Digital Reality',
  description:
    'Avenix Technology is a software engineering studio helping startups and businesses build scalable websites, web applications and automation systems focused on performance, growth and user experience.',
  founded: '2023',
  email: 'hello@avenixtechnology.com',
  phone: '+91 93482 50968',
  whatsapp: '919348250968',
  location: 'Bhubaneswar, Odisha, India',
  socials: {
    linkedin: 'https://www.linkedin.com/company/avenix-technology',
    github: 'https://github.com/avenix-web',
    instagram: 'https://www.instagram.com/avenixtechnology',
    twitter: 'https://twitter.com/avenixtech',
  },
};

// --- Services (expanded from the 5 real services + brief's requested list) ---
export const SERVICES = [
  {
    icon: FiGlobe,
    title: 'Website Development',
    description:
      'Modern, responsive business websites engineered to represent your brand and convert visitors into customers.',
  },
  {
    icon: FiLayout,
    title: 'Web Applications',
    description:
      'End-to-end web applications and internal dashboards built for performance, scale and daily real-world use.',
  },
  {
    icon: FiServer,
    title: 'Spring Boot Backend',
    description:
      'Secure, well-structured Java Spring Boot APIs and services powering reliable, production-ready systems.',
  },
  {
    icon: FiCode,
    title: 'React Development',
    description:
      'Component-driven React front-ends with clean architecture, fast load times and smooth interactions.',
  },
  {
    icon: FiPenTool,
    title: 'UI/UX Design',
    description:
      'Purposeful, user-centered interface design that balances aesthetics with clarity and usability.',
  },
  {
    icon: FiShare2,
    title: 'API Development',
    description:
      'RESTful and integration-ready APIs designed for consistency, documentation and long-term maintainability.',
  },
  {
    icon: FiCpu,
    title: 'AI Integration',
    description:
      'Practical AI and automation features — from chat assistants to smart workflows — built into your product.',
  },
  {
    icon: FiTrendingUp,
    title: 'SEO Optimization',
    description:
      'Technical and on-page SEO so your product is discoverable, fast, and ranks where your customers search.',
  },
  {
    icon: FiTool,
    title: 'Website Maintenance',
    description:
      'Ongoing updates, monitoring and improvements so your product keeps running smoothly after launch.',
  },
  {
    icon: FiUploadCloud,
    title: 'Deployment & Hosting',
    description:
      'CI/CD-ready deployment pipelines and hosting setup on modern cloud infrastructure for reliable uptime.',
  },
];

// --- Why choose us (comparison-style checklist from the brief) ---
export const WHY_CHOOSE_US = [
  { title: 'Affordable Pricing', description: 'Transparent, project-based pricing with no hidden costs.' },
  { title: 'Modern Technologies', description: 'React, Spring Boot, and cloud-native tools — never outdated stacks.' },
  { title: 'Fast Delivery', description: 'Structured sprints and clear milestones that keep timelines on track.' },
  { title: 'Clean Code', description: 'Readable, documented, maintainable code your future team can build on.' },
  { title: 'Mobile Responsive', description: 'Every product is tested and polished across devices and breakpoints.' },
  { title: 'SEO Friendly', description: 'Built with semantic structure and performance for search visibility.' },
  { title: 'Lifetime Support', description: "We're reachable after delivery — bugs and questions don't wait." },
  { title: 'Performance Optimized', description: 'Lighthouse-grade performance budgets enforced from day one.' },
];

// --- Development process timeline ---
export const PROCESS_STEPS = [
  { step: '01', title: 'Requirement Analysis', description: 'Understanding your goals, users and business constraints.' },
  { step: '02', title: 'Planning', description: 'Scoping architecture, timeline and technology decisions.' },
  { step: '03', title: 'UI/UX Design', description: 'Wireframes and high-fidelity design focused on clarity and conversion.' },
  { step: '04', title: 'Development', description: 'Building the product in focused, reviewable sprints.' },
  { step: '05', title: 'Testing', description: 'Cross-browser, cross-device and performance quality checks.' },
  { step: '06', title: 'Deployment', description: 'Shipping to production with CI/CD and monitoring in place.' },
  { step: '07', title: 'Support', description: 'Ongoing maintenance, updates and responsive support.' },
];

// --- Technology stack (from the brief) ---
export const TECHNOLOGIES = [
  'Java', 'Spring Boot', 'React', 'Next.js', 'Tailwind CSS', 'Node.js',
  'PostgreSQL', 'MySQL', 'Docker', 'Git', 'GitHub', 'AWS', 'Vercel', 'Firebase', 'REST APIs',
];

// --- Stats ---
export const STATS = [
  { value: 50, suffix: '+', label: 'Projects Delivered' },
  { value: 20, suffix: '+', label: 'Happy Clients' },
  { value: 99, suffix: '%', label: 'Client Satisfaction' },
  { value: 24, suffix: '/7', label: 'Support Availability' },
];

// --- Trusted by (placeholder startup logos — swap with real client logos) ---
export const TRUSTED_BY = [
  'Nimbus Labs', 'Orbitly', 'Verdant', 'Flux Robotics', 'Northline', 'Cascade Health', 'Solvix', 'Pathway',
];

// --- Testimonials (placeholder — swap with real client quotes) ---
export const TESTIMONIALS = [
  {
    name: 'Riya Sharma',
    role: 'Founder, Nimbus Labs',
    quote:
      'Avenix rebuilt our platform from scratch and it feels like a completely different product — faster, cleaner, and it actually converts.',
    rating: 5,
  },
  {
    name: 'Daniel Cho',
    role: 'CTO, Orbitly',
    quote:
      'Communication was excellent throughout. They understood our backend constraints and delivered a Spring Boot API that just works.',
    rating: 5,
  },
  {
    name: 'Ananya Iyer',
    role: 'Product Lead, Cascade Health',
    quote:
      'The UI/UX work alone was worth the investment. Our booking flow completion rate improved noticeably after the redesign.',
    rating: 5,
  },
  {
    name: 'Marcus Bell',
    role: 'Founder, Flux Robotics',
    quote:
      'Fast, professional, and genuinely good engineers. Avenix shipped our MVP two weeks ahead of schedule.',
    rating: 5,
  },
];

// --- FAQ ---
export const FAQS = [
  {
    question: 'What is your typical project timeline?',
    answer:
      'Most business websites take 2–4 weeks, while full-stack web applications typically take 6–12 weeks depending on scope. We share a clear milestone plan before development begins.',
  },
  {
    question: 'Do you work with startups as well as established businesses?',
    answer:
      'Yes — from early-stage MVPs to established companies modernizing legacy systems, our process scales to fit your stage and budget.',
  },
  {
    question: 'What technologies do you specialize in?',
    answer:
      'Primarily React, Next.js and Tailwind CSS on the front-end, with Java Spring Boot and Node.js on the back-end, deployed on AWS, Vercel or Firebase.',
  },
  {
    question: 'Do you provide support after the project is delivered?',
    answer:
      'Yes. Every project includes a post-launch support window, and we offer ongoing maintenance plans for ongoing updates and monitoring.',
  },
  {
    question: 'Can you integrate AI features into an existing product?',
    answer:
      'Absolutely — we regularly add AI-powered search, chat assistants, and workflow automation into existing web applications.',
  },
  {
    question: 'How much does a project typically cost?',
    answer:
      'Pricing depends on scope and complexity. Business websites generally start around ₹50,000, while full-stack applications with custom backends range higher. We provide a detailed quote after the requirement call.',
  },
];
