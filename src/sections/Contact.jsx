import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import SectionHeading from '../components/ui/SectionHeading';
import { COMPANY } from '../data/siteData';

const CONTACT_ITEMS = [
  { icon: FiMail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { icon: FiPhone, label: 'Phone / WhatsApp', value: COMPANY.phone, href: `https://wa.me/${COMPANY.whatsapp}` },
  { icon: FiMapPin, label: 'Location', value: COMPANY.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Hook up to your backend / form service (e.g. Formspree, Resend, custom API).
    setSent(true);
  };

  return (
    <section id="contact" className="section-container py-24 lg:py-32">
      <SectionHeading
        eyebrow="Contact Us"
        title="Let's build something"
        highlight="great together."
        subtitle="Tell us about your project — we typically respond within one business day."
      />

      <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        {/* Left: details + map */}
        <div className="space-y-6">
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="glass-card flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-blue-600 dark:text-brand-blue-400">
                <Icon size={20} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-ink-900/40 dark:text-white/40">{label}</p>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-blue-600">
                    {value}
                  </a>
                ) : (
                  <p className="font-medium">{value}</p>
                )}
              </div>
            </div>
          ))}

          <div className="flex gap-3">
            <a href={COMPANY.socials.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card flex flex-1 items-center justify-center gap-2 p-4 text-sm font-medium hover:border-brand-blue-600/40">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={COMPANY.socials.github} target="_blank" rel="noopener noreferrer" className="glass-card flex flex-1 items-center justify-center gap-2 p-4 text-sm font-medium hover:border-brand-blue-600/40">
              <FiGithub /> GitHub
            </a>
          </div>

          <div className="glass-card overflow-hidden !p-0">
            <iframe
              title="Avenix Technology location"
              src="https://www.google.com/maps?q=Bhubaneswar,Odisha,India&output=embed"
              className="h-64 w-full grayscale invert-[0.9] contrast-[0.9] dark:invert-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right: form */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          className="glass-card space-y-5 p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">Full Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-brand-ink-900/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-brand-blue-600/50 dark:border-white/10 dark:bg-white/5"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Email Address</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                className="w-full rounded-xl border border-brand-ink-900/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-brand-blue-600/50 dark:border-white/10 dark:bg-white/5"
              />
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Project Details</label>
            <textarea
              required
              name="message"
              rows={6}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your project, timeline and budget..."
              className="w-full resize-none rounded-xl border border-brand-ink-900/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-brand-blue-600/50 dark:border-white/10 dark:bg-white/5"
            />
          </div>
          <button type="submit" className="btn-primary w-full group">
            {sent ? 'Message Sent — Thank You!' : 'Send Message'}
            {!sent && <FiSend className="transition-transform group-hover:translate-x-1" />}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
