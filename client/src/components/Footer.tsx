import { Github, Linkedin, Twitter, Mail, Heart } from 'lucide-react';
import { TransitionLink } from '@/components/TransitionLink';
import { personalInfo } from '@/lib/data';

const socialLinks = [
  { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
];

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Skills', path: '/skills' },
  { label: 'Experience', path: '/experience' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="relative border-t border-white/5"
      style={{ background: 'var(--panel)' }}
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="space-y-4">
            <span 
              className="font-mono text-2xl font-bold"
              style={{ color: 'var(--neon-pink)' }}
            >
              {'<UR/>'}
            </span>
            <p className="text-sm max-w-xs" style={{ color: 'var(--muted-text)' }}>
              Building digital experiences that push boundaries. 
              Let's create something amazing together.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--neon-cyan)' }}>
              Navigation
            </h3>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <TransitionLink key={link.path} href={link.path}>
                  <span 
                    className="text-sm transition-colors cursor-pointer hover:text-white"
                    style={{ color: 'var(--muted-text)' }}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </span>
                </TransitionLink>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--neon-cyan)' }}>
              Connect
            </h3>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg transition-all duration-200 hover-elevate"
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: 'var(--muted-text)'
                  }}
                  aria-label={label}
                  data-testid={`social-${label.toLowerCase()}`}
                >
                  <Icon className="w-5 h-5 hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm flex items-center gap-1" style={{ color: 'var(--muted-text)' }}>
            Made with <Heart className="w-4 h-4" style={{ color: 'var(--neon-pink)' }} /> by {personalInfo.name}
          </p>
          <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
            {currentYear} All rights reserved.
          </p>
        </div>
      </div>

      <div 
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--neon-pink), var(--neon-cyan), transparent)'
        }}
      />
    </footer>
  );
}
