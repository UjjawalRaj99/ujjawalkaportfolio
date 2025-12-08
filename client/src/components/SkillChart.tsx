import { useEffect, useState, useRef } from 'react';
import type { Skill } from '@/lib/data';

interface SkillChartProps {
  skill: Skill;
  index: number;
  inView: boolean;
}

export function SkillBar({ skill, index, inView }: SkillChartProps) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setWidth(skill.level);
      }, index * 100);
      return () => clearTimeout(timer);
    }
  }, [inView, skill.level, index]);

  const getColor = () => {
    if (skill.category === 'frontend') return 'var(--neon-pink)';
    if (skill.category === 'backend') return 'var(--neon-cyan)';
    if (skill.category === 'languages') return 'var(--neon-lime)';
    return 'var(--neon-pink)';
  };

  return (
    <div 
      className="space-y-2"
      data-testid={`skill-bar-${skill.name.toLowerCase().replace(/\./g, '-')}`}
    >
      <div className="flex justify-between items-center">
        <span className="font-mono text-sm font-medium">{skill.name}</span>
        <span 
          className="font-mono text-xs"
          style={{ color: getColor() }}
        >
          {skill.level}%
        </span>
      </div>
      <div 
        className="h-2 rounded-full overflow-hidden"
        style={{ background: 'rgba(255, 255, 255, 0.05)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${getColor()}, ${getColor()}80)`,
            boxShadow: `0 0 10px ${getColor()}60`,
          }}
        />
      </div>
    </div>
  );
}

interface RadialChartProps {
  skill: Skill;
  size?: number;
  strokeWidth?: number;
  inView: boolean;
  delay?: number;
}

export function RadialChart({ 
  skill, 
  size = 120, 
  strokeWidth = 8, 
  inView,
  delay = 0 
}: RadialChartProps) {
  const [progress, setProgress] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setProgress(skill.level);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [inView, skill.level, delay]);

  const getColor = () => {
    if (skill.category === 'frontend') return 'var(--neon-pink)';
    if (skill.category === 'backend') return 'var(--neon-cyan)';
    if (skill.category === 'languages') return 'var(--neon-lime)';
    return 'var(--neon-pink)';
  };

  return (
    <div 
      className="relative flex flex-col items-center gap-3"
      data-testid={`skill-radial-${skill.name.toLowerCase().replace(/\./g, '-')}`}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
          style={{
            filter: `drop-shadow(0 0 6px ${getColor()})`,
          }}
        />
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <span 
          className="font-mono text-lg font-bold"
          style={{ color: getColor() }}
        >
          {Math.round(progress)}%
        </span>
      </div>
      
      <span className="font-mono text-sm font-medium text-center">
        {skill.name}
      </span>
    </div>
  );
}

interface SkillCategoryProps {
  title: string;
  skills: Skill[];
  color: string;
}

export function SkillCategory({ title, skills, color }: SkillCategoryProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref}
      className="p-6 rounded-xl gradient-border"
      data-testid={`skill-category-${title.toLowerCase().replace(/\s/g, '-')}`}
    >
      <h3 
        className="font-mono text-sm font-semibold uppercase tracking-wider mb-6"
        style={{ color }}
      >
        {title}
      </h3>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <SkillBar 
            key={skill.name} 
            skill={skill} 
            index={index} 
            inView={inView}
          />
        ))}
      </div>
    </div>
  );
}
