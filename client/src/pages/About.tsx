import { GraduationCap, MapPin, Mail, Code2 } from 'lucide-react';
import { useState } from 'react';
import { personalInfo, education } from '@/lib/data';

export default function About() {
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--bg)' }}
      data-testid="page-about"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <span 
            className="font-mono text-sm uppercase tracking-wider"
            style={{ color: 'var(--neon-pink)' }}
          >
            About Me
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            The Developer Behind<br />
            <span style={{ color: 'var(--neon-cyan)' }}>The Code</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <p 
              className="text-lg leading-relaxed"
              style={{ color: 'var(--muted-text)' }}
              data-testid="bio-text"
            >
              {personalInfo.bio}
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-lg"
                  style={{ background: 'rgba(255, 0, 200, 0.1)' }}
                >
                  <MapPin className="w-5 h-5" style={{ color: 'var(--neon-pink)' }} />
                </div>
                <span>{personalInfo.location}</span>
              </div>

              <div className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-lg"
                  style={{ background: 'rgba(0, 229, 255, 0.1)' }}
                >
                  <Mail className="w-5 h-5" style={{ color: 'var(--neon-cyan)' }} />
                </div>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="hover:underline"
                  style={{ color: 'var(--neon-cyan)' }}
                >
                  {personalInfo.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div 
                  className="p-2 rounded-lg"
                  style={{ background: 'rgba(168, 255, 0, 0.1)' }}
                >
                  <Code2 className="w-5 h-5" style={{ color: 'var(--neon-lime)' }} />
                </div>
                <span>{personalInfo.title}</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div 
              className="aspect-square rounded-xl overflow-hidden relative"
              style={{
                background: 'linear-gradient(135deg, rgba(255,0,200,0.2), rgba(0,229,255,0.2))',
                border: '2px solid',
                borderColor: 'var(--neon-pink)',
                boxShadow: '0 0 40px rgba(255, 0, 200, 0.2)',
              }}
            >
              {!imageError ? (
                <img
                  src="/images/profile.jpg"
                  alt={`${personalInfo.name} - ${personalInfo.title}`}
                  className="w-full h-full object-cover"
                  onError={() => setImageError(true)}
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span 
                    className="text-9xl font-bold font-mono opacity-30"
                    style={{ color: 'var(--neon-pink)' }}
                  >
                    {personalInfo.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            <div 
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-lg flex items-center justify-center animate-float"
              style={{
                background: 'var(--panel)',
                border: '1px solid',
                borderColor: 'var(--neon-cyan)',
                boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)',
              }}
            >
              <span 
                className="font-mono text-2xl font-bold"
                style={{ color: 'var(--neon-cyan)' }}
              >
                4+
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-6 h-6" style={{ color: 'var(--neon-lime)' }} />
            <h2 
              className="text-2xl font-bold font-mono"
              style={{ color: 'var(--neon-lime)' }}
            >
              Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl gradient-border"
                data-testid={`education-${index}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p style={{ color: 'var(--neon-cyan)' }}>{edu.field}</p>
                  </div>
                  <span 
                    className="font-mono text-sm"
                    style={{ color: 'var(--muted-text)' }}
                  >
                    {edu.duration}
                  </span>
                </div>
                
                <p 
                  className="font-medium mb-3"
                  style={{ color: 'var(--neon-pink)' }}
                >
                  {edu.institution}
                </p>
                
                <p 
                  className="text-sm"
                  style={{ color: 'var(--muted-text)' }}
                >
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
