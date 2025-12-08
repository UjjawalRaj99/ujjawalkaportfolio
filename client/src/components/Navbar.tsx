import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TransitionLink, usePageTransition } from '@/components/TransitionLink';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { startTransition } = usePageTransition();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleMobileNavClick = (path: string) => {
    setIsOpen(false);
    if (path !== location) {
      startTransition(path);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#06040a]/90 backdrop-blur-md border-b border-white/5' 
          : 'bg-transparent'
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <TransitionLink href="/">
            <span 
              className="font-mono text-xl font-bold tracking-tight cursor-pointer"
              style={{ color: 'var(--neon-pink)' }}
              data-testid="logo"
            >
              {'<UR/>'}
            </span>
          </TransitionLink>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <TransitionLink key={link.path} href={link.path}>
                <span
                  className={`relative px-4 py-2 font-medium text-sm transition-all duration-200 cursor-pointer ${
                    location === link.path
                      ? 'text-[var(--neon-pink)]'
                      : 'text-[var(--muted-text)] hover:text-white'
                  }`}
                  data-testid={`nav-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                  {location === link.path && (
                    <span 
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                      style={{ 
                        background: 'var(--neon-pink)',
                        boxShadow: '0 0 10px var(--neon-pink)'
                      }}
                    />
                  )}
                </span>
              </TransitionLink>
            ))}
          </div>

          <div className="hidden md:block">
            <TransitionLink href="/contact">
              <Button
                className="font-mono text-sm"
                style={{
                  background: 'var(--neon-pink)',
                  color: '#000',
                  boxShadow: '0 0 20px rgba(255, 0, 200, 0.3)',
                }}
                data-testid="cta-button"
              >
                Let's Talk
              </Button>
            </TransitionLink>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="mobile-menu-button"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        style={{ 
          background: 'rgba(6, 4, 10, 0.98)',
          backdropFilter: 'blur(20px)',
          top: '64px'
        }}
        data-testid="mobile-menu"
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <button
              key={link.path}
              onClick={() => handleMobileNavClick(link.path)}
              className={`text-2xl font-medium transition-all duration-200 cursor-pointer animate-fade-in bg-transparent border-none ${
                location === link.path
                  ? 'neon-text-pink'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                color: location === link.path ? 'var(--neon-pink)' : undefined
              }}
              data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </button>
          ))}
          
          <Button
            className="mt-4 font-mono text-lg px-8 py-6"
            onClick={() => handleMobileNavClick('/contact')}
            style={{
              background: 'var(--neon-pink)',
              color: '#000',
              boxShadow: '0 0 30px rgba(255, 0, 200, 0.4)',
            }}
            data-testid="mobile-cta-button"
          >
            Let's Talk
          </Button>
        </div>
      </div>
    </nav>
  );
}
