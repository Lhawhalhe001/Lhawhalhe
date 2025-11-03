export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  category: 'web' | 'design' | 'all';
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive admin dashboard for managing online stores with real-time analytics, inventory management, and order processing.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/lhawhalhe/ecommerce-dashboard',
    category: 'web',
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management platform with drag-and-drop functionality, real-time updates, and team collaboration features.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'tRPC'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/lhawhalhe/task-manager',
    category: 'web',
  },
  {
    id: '3',
    title: 'Mobile Banking UI',
    description: 'Modern mobile banking interface design with focus on accessibility, security, and seamless user experience.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    tags: ['Figma', 'UI/UX', 'Mobile Design', 'Prototyping'],
    liveUrl: 'https://figma.com/example',
    category: 'design',
  },
];
