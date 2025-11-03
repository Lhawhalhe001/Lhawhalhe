import { Calendar, Clock } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      title: 'Building Accessible Web Applications',
      excerpt: 'Learn the fundamentals of web accessibility and how to implement WCAG guidelines in your React applications.',
      date: '2024-03-15',
      readTime: '8 min read',
      category: 'Accessibility',
    },
    {
      title: 'Modern State Management in React',
      excerpt: 'Exploring different state management solutions from Context API to Zustand, and when to use each approach.',
      date: '2024-03-01',
      readTime: '12 min read',
      category: 'React',
    },
    {
      title: 'Design Systems: A Practical Guide',
      excerpt: 'How to create and maintain a design system that scales with your product and team.',
      date: '2024-02-20',
      readTime: '10 min read',
      category: 'Design',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Blog
          </h1>
          <p className="text-xl text-muted-foreground">
            Thoughts on web development, design, and everything in between.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="space-y-6 max-w-4xl">
          {posts.map((post, index) => (
            <article
              key={index}
              className="p-8 rounded-xl card-glass hover-lift cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {post.category}
                </span>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              <h2 className="text-2xl font-heading font-bold mb-3 hover:text-primary transition-colors">
                {post.title}
              </h2>

              <p className="text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-12 text-center p-8 rounded-xl bg-muted/50">
          <p className="text-muted-foreground">
            More articles coming soon! Follow me on{' '}
            <a
              href="https://twitter.com/lhawhalhe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Twitter
            </a>{' '}
            for updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Blog;
