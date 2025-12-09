import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { TransitionLink } from '@/components/TransitionLink';
import Hero3D from '@/components/Hero3D';
import { personalInfo } from '@/lib/data';

export default function Home() {
  const [imageError, setImageError] = useState(false);
  
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="relative" data-testid="page-home">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden scanlines">
        <Hero3D />
        
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, var(--bg) 70%)'
          }}
        />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div 
            className="inline-block mb-6 px-4 py-2 rounded-full border animate-fade-in"
            style={{ 
              borderColor: 'rgba(255, 0, 200, 0.3)',
              background: 'rgba(255, 0, 200, 0.05)'
            }}
          >
            <span className="font-mono text-sm" style={{ color: 'var(--neon-pink)' }}>
              Available for new projects
            </span>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div 
              className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2"
              style={{
                borderColor: 'var(--neon-pink)',
                boxShadow: '0 0 30px rgba(255, 0, 200, 0.4)',
              }}
            >
              {!imageError ? (
                <img
                  src="/images/profile.jpg"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                  loading="lazy"
                />
              ) : (
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,0,200,0.2), rgba(0,229,255,0.2))',
                  }}
                >
                  <span 
                    className="text-4xl md:text-5xl font-bold font-mono"
                    style={{ color: 'var(--neon-pink)' }}
                  >
                    {personalInfo.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up"
            data-testid="hero-title"
          >
            <span className="font-mono" style={{ color: 'var(--neon-pink)' }}>{'<'}</span>
            {personalInfo.name.split(' ')[0]}
            <span 
              className="block md:inline md:ml-4 neon-text-cyan"
              style={{ color: 'var(--neon-cyan)' }}
            >
              {personalInfo.name.split(' ')[1]}
            </span>
            <span className="font-mono" style={{ color: 'var(--neon-pink)' }}>{'/>'}</span>
          </h1>

          <p 
            className="text-xl md:text-2xl mb-4 animate-slide-up stagger-1"
            style={{ color: 'var(--muted-text)' }}
            data-testid="hero-subtitle"
          >
            {personalInfo.title}
          </p>

          <p 
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto animate-slide-up stagger-2 opacity-0"
            style={{ color: 'var(--muted-text)', animationFillMode: 'forwards' }}
          >
            {personalInfo.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-3 opacity-0" style={{ animationFillMode: 'forwards' }}>
            <TransitionLink href="/projects">
              <Button
                size="lg"
                className="font-mono group"
                style={{
                  background: 'var(--neon-pink)',
                  color: '#000',
                  boxShadow: '0 0 30px rgba(255, 0, 200, 0.4)',
                }}
                data-testid="cta-projects"
              >
                View My Work
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </TransitionLink>
            
            <TransitionLink href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="font-mono"
                style={{
                  borderColor: 'var(--neon-cyan)',
                  color: 'var(--neon-cyan)',
                }}
                data-testid="cta-contact"
              >
                Get In Touch
              </Button>
            </TransitionLink>
          </div>
        </div>

        <button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float"
          style={{ color: 'var(--muted-text)' }}
          aria-label="Scroll down"
          data-testid="scroll-indicator"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </section>

      <section 
        className="py-24 px-4"
        style={{ background: 'var(--bg)' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              className="p-8 rounded-xl text-center gradient-border"
              data-testid="stat-experience"
            >
              <div 
                className="text-5xl font-bold font-mono mb-2"
                style={{ color: 'var(--neon-pink)' }}
              >
                4+
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Years Experience</div>
            </div>

            <div 
              className="p-8 rounded-xl text-center gradient-border"
              data-testid="stat-projects"
            >
              <div 
                className="text-5xl font-bold font-mono mb-2"
                style={{ color: 'var(--neon-cyan)' }}
              >
                20+
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Projects Completed</div>
            </div>

            <div 
              className="p-8 rounded-xl text-center gradient-border"
              data-testid="stat-clients"
            >
              <div 
                className="text-5xl font-bold font-mono mb-2"
                style={{ color: 'var(--neon-lime)' }}
              >
                15+
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Happy Clients</div>
            </div>
          </div>
        </div>
      </section>

      <section 
        className="py-24 px-4"
        style={{ background: 'var(--panel)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{ color: 'var(--neon-cyan)' }}
          >
            Ready to build something amazing?
          </h2>
          <p 
            className="text-lg mb-8 max-w-2xl mx-auto"
            style={{ color: 'var(--muted-text)' }}
          >
            I'm always excited to work on new projects that push creative and technical boundaries.
          </p>
          <TransitionLink href="/contact">
            <Button
              size="lg"
              className="font-mono"
              style={{
                background: 'var(--neon-pink)',
                color: '#000',
                boxShadow: '0 0 30px rgba(255, 0, 200, 0.4)',
              }}
              data-testid="cta-bottom"
            >
              Start a Conversation
            </Button>
          </TransitionLink>
        </div>
      </section>
    </div>
  );
}
