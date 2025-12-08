import { useRef, useState, useCallback } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/data';

interface ProjectCardProps {
  project: Project;
  onViewDetails?: (project: Project) => void;
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    setRotation({ x: rotateX, y: rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 });
    setIsHovering(false);
  }, []);

  const getCategoryColor = () => {
    switch (project.category) {
      case 'frontend': return 'var(--neon-pink)';
      case 'fullstack': return 'var(--neon-cyan)';
      case '3d': return 'var(--neon-lime)';
      case 'mobile': return '#f97316';
      default: return 'var(--neon-pink)';
    }
  };

  return (
    <div
      ref={cardRef}
      className="relative group"
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      data-testid={`project-card-${project.id}`}
    >
      <div
        className="relative overflow-hidden rounded-xl transition-all duration-200"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          background: 'var(--panel)',
          border: '1px solid',
          borderColor: isHovering ? getCategoryColor() : 'rgba(255, 255, 255, 0.05)',
          boxShadow: isHovering 
            ? `0 20px 40px -20px ${getCategoryColor()}40`
            : 'none',
        }}
      >
        <div 
          className="aspect-video relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(255,0,200,0.1), rgba(0,229,255,0.1))' }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span 
              className="font-mono text-6xl font-bold opacity-20"
              style={{ color: getCategoryColor() }}
            >
              {project.title.charAt(0)}
            </span>
          </div>

          <div 
            className={`absolute inset-0 bg-gradient-to-t from-[var(--panel)] via-transparent to-transparent transition-opacity duration-300 ${
              isHovering ? 'opacity-100' : 'opacity-0'
            }`}
          />
          
          <div 
            className={`absolute inset-0 flex items-center justify-center gap-4 transition-all duration-300 ${
              isHovering ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full transition-transform hover:scale-110"
                style={{ 
                  background: 'var(--neon-pink)',
                  color: '#000'
                }}
                data-testid={`project-live-${project.id}`}
                aria-label="View live project"
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full transition-transform hover:scale-110"
                style={{ 
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)'
                }}
                data-testid={`project-github-${project.id}`}
                aria-label="View source code"
              >
                <Github className="w-5 h-5" />
              </a>
            )}
          </div>

          <Badge
            className="absolute top-4 right-4 font-mono text-xs uppercase"
            style={{
              background: `${getCategoryColor()}20`,
              borderColor: getCategoryColor(),
              color: getCategoryColor(),
            }}
          >
            {project.category}
          </Badge>
        </div>

        <div className="p-6 space-y-4">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p 
            className="text-sm line-clamp-2"
            style={{ color: 'var(--muted-text)' }}
          >
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <Badge 
                key={tech}
                variant="secondary"
                className="font-mono text-xs"
              >
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 4 && (
              <Badge 
                variant="secondary"
                className="font-mono text-xs"
              >
                +{project.technologies.length - 4}
              </Badge>
            )}
          </div>

          {onViewDetails && (
            <Button
              variant="ghost"
              className="w-full group/btn font-mono text-sm"
              onClick={() => onViewDetails(project)}
              data-testid={`project-details-${project.id}`}
            >
              View Details
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
