import { useState } from 'react';
import { ProjectCard } from '@/components/ProjectCard';
import { projects, Project } from '@/data/projects';
import { Button } from '@/components/ui/button';

const Work = () => {
  const [filter, setFilter] = useState<'all' | 'web' | 'design'>('all');

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  const filters = [
    { value: 'all' as const, label: 'All Projects' },
    { value: 'web' as const, label: 'Web Development' },
    { value: 'design' as const, label: 'UI/UX Design' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            My Work
          </h1>
          <p className="text-xl text-muted-foreground">
            A selection of projects I've worked on, showcasing my skills in frontend
            development and UI/UX design.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {filters.map((f) => (
            <Button
              key={f.value}
              variant={filter === f.value ? 'default' : 'outline'}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Work;
