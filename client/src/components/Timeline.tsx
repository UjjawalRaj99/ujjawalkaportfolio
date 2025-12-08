import { useRef, useState, useEffect } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import type { Experience } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isLast: boolean;
}

function TimelineItem({ experience, index, isLast }: TimelineItemProps) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div 
      ref={ref}
      className={`relative flex items-start gap-6 ${
        inView ? 'animate-slide-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 0.15}s` }}
      data-testid={`timeline-item-${experience.id}`}
    >
      <div className="hidden md:flex flex-col items-center">
        <div 
          className="w-4 h-4 rounded-full border-2 z-10"
          style={{ 
            borderColor: 'var(--neon-cyan)',
            background: 'var(--bg)',
            boxShadow: '0 0 10px var(--neon-cyan)'
          }}
        />
        {!isLast && (
          <div 
            className="w-0.5 h-full min-h-[120px]"
            style={{ 
              background: 'linear-gradient(to bottom, var(--neon-cyan), transparent)'
            }}
          />
        )}
      </div>

      <div 
        className="flex-1 p-6 rounded-xl transition-all duration-300 hover:-translate-y-1 gradient-border"
        style={{ 
          background: 'var(--panel)',
        }}
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">{experience.role}</h3>
            <div className="flex items-center gap-2" style={{ color: 'var(--neon-pink)' }}>
              <Briefcase className="w-4 h-4" />
              <span className="font-mono text-sm">{experience.company}</span>
            </div>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-1">
            <div className="flex items-center gap-2" style={{ color: 'var(--muted-text)' }}>
              <Calendar className="w-4 h-4" />
              <span className="font-mono text-xs">
                {experience.startDate} - {experience.endDate}
              </span>
            </div>
            <span 
              className="font-mono text-xs"
              style={{ color: 'var(--neon-cyan)' }}
            >
              {experience.duration}
            </span>
          </div>
        </div>

        <ul className="space-y-2 mb-4">
          {experience.description.map((item, i) => (
            <li 
              key={i}
              className="flex items-start gap-2 text-sm"
              style={{ color: 'var(--muted-text)' }}
            >
              <span 
                className="mt-2 w-1 h-1 rounded-full flex-shrink-0"
                style={{ background: 'var(--neon-lime)' }}
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <Badge 
              key={tech}
              variant="secondary"
              className="font-mono text-xs"
              style={{
                background: 'rgba(255, 0, 200, 0.1)',
                borderColor: 'rgba(255, 0, 200, 0.3)',
                color: 'var(--neon-pink)'
              }}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

interface TimelineProps {
  experiences: Experience[];
}

export default function Timeline({ experiences }: TimelineProps) {
  return (
    <div 
      className="relative space-y-8"
      data-testid="timeline"
    >
      {experiences.map((experience, index) => (
        <TimelineItem 
          key={experience.id}
          experience={experience}
          index={index}
          isLast={index === experiences.length - 1}
        />
      ))}
    </div>
  );
}
