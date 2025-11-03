import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const ProjectCard = ({ title, description, image, tags, liveUrl, repoUrl }: ProjectCardProps) => {
  return (
    <Card className="group overflow-hidden hover-lift border-card-border">
      {/* Project Image */}
      <div className="relative h-56 overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <CardHeader>
        <h3 className="text-2xl font-heading font-semibold group-hover:text-primary transition-colors">
          {title}
        </h3>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        
        {/* Technology Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex gap-3">
        {liveUrl && (
          <Button asChild variant="default" size="sm" className="flex-1">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </a>
          </Button>
        )}
        
        {repoUrl && (
          <Button asChild variant="outline" size="sm" className="flex-1">
            <a href={repoUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              Source Code
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
