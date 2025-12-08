import { Briefcase } from 'lucide-react';
import { experiences } from '@/lib/data';
import Timeline from '@/components/Timeline';

export default function Experience() {
  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--bg)' }}
      data-testid="page-experience"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <span 
            className="font-mono text-sm uppercase tracking-wider"
            style={{ color: 'var(--neon-pink)' }}
          >
            Work Experience
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Professional<br />
            <span style={{ color: 'var(--neon-cyan)' }}>Journey</span>
          </h1>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{ color: 'var(--muted-text)' }}
          >
            A track record of building impactful products and leading technical initiatives 
            across diverse industries.
          </p>
        </div>

        <div 
          className="mb-12 p-6 rounded-xl flex items-center justify-between gap-4 flex-wrap"
          style={{ 
            background: 'var(--panel)',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <div className="flex items-center gap-3">
            <div 
              className="p-3 rounded-lg"
              style={{ background: 'rgba(255, 0, 200, 0.1)' }}
            >
              <Briefcase className="w-6 h-6" style={{ color: 'var(--neon-pink)' }} />
            </div>
            <div>
              <div 
                className="text-2xl font-bold font-mono"
                style={{ color: 'var(--neon-pink)' }}
              >
                4+ Years
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Total Experience</div>
            </div>
          </div>

          <div className="h-12 w-px hidden md:block" style={{ background: 'rgba(255,255,255,0.1)' }} />

          <div className="flex items-center gap-3">
            <div 
              className="p-3 rounded-lg"
              style={{ background: 'rgba(0, 229, 255, 0.1)' }}
            >
              <span 
                className="text-xl font-bold font-mono"
                style={{ color: 'var(--neon-cyan)' }}
              >
                3
              </span>
            </div>
            <div>
              <div 
                className="text-2xl font-bold font-mono"
                style={{ color: 'var(--neon-cyan)' }}
              >
                Companies
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Collaborated With</div>
            </div>
          </div>

          <div className="h-12 w-px hidden md:block" style={{ background: 'rgba(255,255,255,0.1)' }} />

          <div className="flex items-center gap-3">
            <div 
              className="p-3 rounded-lg"
              style={{ background: 'rgba(168, 255, 0, 0.1)' }}
            >
              <span 
                className="text-xl font-bold font-mono"
                style={{ color: 'var(--neon-lime)' }}
              >
                10+
              </span>
            </div>
            <div>
              <div 
                className="text-2xl font-bold font-mono"
                style={{ color: 'var(--neon-lime)' }}
              >
                Technologies
              </div>
              <div style={{ color: 'var(--muted-text)' }}>Mastered</div>
            </div>
          </div>
        </div>

        <Timeline experiences={experiences} />

        <div 
          className="mt-16 p-8 rounded-xl text-center"
          style={{ 
            background: 'linear-gradient(135deg, rgba(0,229,255,0.1), rgba(168,255,0,0.1))',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <h3 
            className="text-xl font-bold mb-2"
            style={{ color: 'var(--neon-cyan)' }}
          >
            Open to Opportunities
          </h3>
          <p style={{ color: 'var(--muted-text)' }}>
            Interested in full-time roles, freelance projects, or technical consulting.
            Let's discuss how I can add value to your team.
          </p>
        </div>
      </div>
    </div>
  );
}
