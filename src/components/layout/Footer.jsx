import { useState } from 'react';
import { FiGithub, FiLinkedin, FiInstagram, FiTwitter, FiArrowUpRight } from 'react-icons/fi';
import { COMPANY, NAV_LINKS, SERVICES } from '../../data/siteData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-brand-ink-900/10 dark:border-white/10">
      <div className="section-container py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-lg font-bold text-white">A</span>
              <span className="text-lg font-bold">{COMPANY.shortName}<span className="text-brand-blue-500">.</span></span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-ink-900/60 dark:text-white/60">
              {COMPANY.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: FiLinkedin, href: COMPANY.socials.linkedin },
                { icon: FiGithub, href: COMPANY.socials.github },
                { icon: FiInstagram, href: COMPANY.socials.instagram },
                { icon: FiTwitter, href: COMPANY.socials.twitter },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-ink-900/10 text-brand-ink-900/60 transition hover:-translate-y-1 hover:border-brand-blue-600/40 hover:text-brand-blue-600 dark:border-white/10 dark:text-white/60"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink-900/40 dark:text-white/40">Quick Links</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-sm text-brand-ink-900/70 transition hover:text-brand-blue-600 dark:text-white/70 dark:hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink-900/40 dark:text-white/40">Services</h4>
            <ul className="mt-5 space-y-3">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-brand-ink-900/70 transition hover:text-brand-blue-600 dark:text-white/70 dark:hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-ink-900/40 dark:text-white/40">Stay Updated</h4>
            <p className="mt-5 text-sm text-brand-ink-900/60 dark:text-white/60">
              Occasional notes on new projects and product updates. No spam.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-brand-ink-900/10 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-brand-blue-600/50 dark:border-white/10 dark:bg-white/5"
              />
              <button type="submit" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                <FiArrowUpRight />
              </button>
            </form>
            {subscribed && <p className="mt-2 text-xs text-brand-blue-500">Thanks — you're subscribed.</p>}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-brand-ink-900/10 pt-8 text-sm text-brand-ink-900/50 dark:border-white/10 dark:text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>Designed & built by Avenix Technology.</p>
        </div>
      </div>
    </footer>
  );
}
