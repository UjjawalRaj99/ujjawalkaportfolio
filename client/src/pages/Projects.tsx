import { useState } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import { projects, type Project } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: '3d', label: '3D / WebGL' },
  { id: 'mobile', label: 'Mobile' },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend': return 'var(--neon-pink)';
      case 'fullstack': return 'var(--neon-cyan)';
      case '3d': return 'var(--neon-lime)';
      case 'mobile': return '#f97316';
      default: return 'var(--neon-pink)';
    }
  };

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--bg)' }}
      data-testid="page-projects"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <span 
            className="font-mono text-sm uppercase tracking-wider"
            style={{ color: 'var(--neon-pink)' }}
          >
            Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Featured<br />
            <span style={{ color: 'var(--neon-cyan)' }}>Projects</span>
          </h1>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{ color: 'var(--muted-text)' }}
          >
            A selection of projects that showcase my skills in frontend development, 
            3D graphics, and full-stack engineering.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? 'default' : 'outline'}
              className="font-mono text-sm"
              onClick={() => setActiveFilter(filter.id)}
              style={activeFilter === filter.id ? {
                background: 'var(--neon-pink)',
                color: '#000',
                boxShadow: '0 0 20px rgba(255, 0, 200, 0.3)',
              } : {
                borderColor: 'rgba(255, 255, 255, 0.1)',
              }}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div 
            className="text-center py-16"
            style={{ color: 'var(--muted-text)' }}
          >
            <p className="text-lg">No projects found in this category.</p>
            <Button
              variant="ghost"
              className="mt-4 font-mono"
              onClick={() => setActiveFilter('all')}
              data-testid="show-all-button"
            >
              Show all projects
            </Button>
          </div>
        )}
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent 
          className="max-w-2xl"
          style={{ 
            background: 'var(--panel)',
            border: '1px solid',
            borderColor: selectedProject ? getCategoryColor(selectedProject.category) : 'transparent',
          }}
        >
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge
                      className="mb-2 font-mono text-xs uppercase"
                      style={{
                        background: `${getCategoryColor(selectedProject.category)}20`,
                        borderColor: getCategoryColor(selectedProject.category),
                        color: getCategoryColor(selectedProject.category),
                      }}
                    >
                      {selectedProject.category}
                    </Badge>
                    <DialogTitle className="text-2xl font-bold">
                      {selectedProject.title}
                    </DialogTitle>
                  </div>
                </div>
                <DialogDescription asChild>
                  <div className="space-y-4 pt-4">
                    <p style={{ color: 'var(--muted-text)' }}>
                      {selectedProject.longDescription}
                    </p>

                    <div>
                      <h4 
                        className="font-mono text-sm font-semibold mb-2"
                        style={{ color: 'var(--neon-cyan)' }}
                      >
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech) => (
                          <Badge 
                            key={tech}
                            variant="secondary"
                            className="font-mono text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            className="font-mono"
                            style={{
                              background: 'var(--neon-pink)',
                              color: '#000',
                            }}
                            data-testid="modal-live-link"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </Button>
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button
                            variant="outline"
                            className="font-mono"
                            style={{
                              borderColor: 'var(--neon-cyan)',
                              color: 'var(--neon-cyan)',
                            }}
                            data-testid="modal-github-link"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            Source Code
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
