import { Calendar } from 'lucide-react';

interface TimelineItemProps {
  year: string;
  title: string;
  company?: string;
  description: string;
}

const TimelineItem = ({ year, title, company, description }: TimelineItemProps) => {
  return (
    <div className="relative pl-8 pb-12 border-l-2 border-border last:pb-0">
      {/* Timeline dot */}
      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background"></div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-primary font-medium">
          <Calendar className="h-4 w-4" />
          <span>{year}</span>
        </div>
        
        <h3 className="text-xl font-heading font-semibold">
          {title}
        </h3>
        
        {company && (
          <p className="text-muted-foreground font-medium">{company}</p>
        )}
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export const Timeline = () => {
  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Frontend Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading the frontend architecture for enterprise applications. Mentoring junior developers and establishing best practices for React and TypeScript development.',
    },
    {
      year: '2021 - 2023',
      title: 'UI/UX Designer & Frontend Developer',
      company: 'Creative Digital Studio',
      description: 'Designed and developed responsive web applications. Collaborated with cross-functional teams to deliver high-quality digital products.',
    },
    {
      year: '2019 - 2021',
      title: 'Frontend Developer',
      company: 'StartUp Labs',
      description: 'Built scalable frontend solutions for multiple SaaS products. Focused on performance optimization and user experience enhancement.',
    },
    {
      year: '2018',
      title: 'Started Web Development Journey',
      description: 'Began learning web development through online courses and personal projects. Discovered passion for creating beautiful, functional interfaces.',
    },
  ];

  return (
    <div className="max-w-3xl">
      {experiences.map((exp, index) => (
        <TimelineItem key={index} {...exp} />
      ))}
    </div>
  );
};
