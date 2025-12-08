import { useState, useRef, useEffect } from 'react';
import { Code2, Server, Wrench, FileCode } from 'lucide-react';
import { skills } from '@/lib/data';
import { SkillCategory, RadialChart } from '@/components/SkillChart';

const categories = [
  { id: 'frontend', label: 'Frontend', icon: Code2, color: 'var(--neon-pink)' },
  { id: 'backend', label: 'Backend', icon: Server, color: 'var(--neon-cyan)' },
  { id: 'languages', label: 'Languages', icon: FileCode, color: 'var(--neon-lime)' },
  { id: 'tools', label: 'Tools', icon: Wrench, color: '#f97316' },
];

export default function Skills() {
  const [inView, setInView] = useState(false);
  const radialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (radialRef.current) {
      observer.observe(radialRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const topSkills = skills.slice(0, 6);

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--bg)' }}
      data-testid="page-skills"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <span 
            className="font-mono text-sm uppercase tracking-wider"
            style={{ color: 'var(--neon-pink)' }}
          >
            Skills & Expertise
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Technologies I<br />
            <span style={{ color: 'var(--neon-cyan)' }}>Work With</span>
          </h1>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{ color: 'var(--muted-text)' }}
          >
            A comprehensive toolkit built over years of professional experience, 
            constantly evolving with the latest technologies.
          </p>
        </div>

        <div 
          ref={radialRef}
          className="mb-20 p-8 rounded-xl"
          style={{ background: 'var(--panel)' }}
        >
          <h2 
            className="text-xl font-bold font-mono mb-8 text-center"
            style={{ color: 'var(--neon-pink)' }}
          >
            Core Proficiencies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {topSkills.map((skill, index) => (
              <RadialChart 
                key={skill.name}
                skill={skill}
                size={100}
                strokeWidth={6}
                inView={inView}
                delay={index * 150}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => {
            const categorySkills = skills.filter(s => s.category === category.id);
            if (categorySkills.length === 0) return null;
            
            return (
              <SkillCategory
                key={category.id}
                title={category.label}
                skills={categorySkills}
                color={category.color}
              />
            );
          })}
        </div>

        <div 
          className="mt-16 p-8 rounded-xl text-center"
          style={{ 
            background: 'linear-gradient(135deg, rgba(255,0,200,0.1), rgba(0,229,255,0.1))',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          <h3 
            className="text-xl font-bold mb-4"
            style={{ color: 'var(--neon-lime)' }}
          >
            Always Learning
          </h3>
          <p style={{ color: 'var(--muted-text)' }}>
            Currently exploring: Rust, WebAssembly, AI/ML integration, and advanced 3D graphics with WebGPU
          </p>
        </div>
      </div>
    </div>
  );
}
