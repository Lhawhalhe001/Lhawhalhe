import { Hero } from '@/components/Hero';
import { Timeline } from '@/components/Timeline';
import { ProjectCard } from '@/components/ProjectCard';
import { ContactForm } from '@/components/ContactForm';
import { Code2, Palette, Lightbulb, Zap, Code, Smartphone, CheckCircle, Calendar, Clock, Mail, MapPin, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects';
import { useState } from 'react';

const Home = () => {
  const [filter, setFilter] = useState<'all' | 'web' | 'design'>('all');

  const filteredProjects = projects.filter(
    (project) => filter === 'all' || project.category === filter
  );

  const filters = [
    { value: 'all' as const, label: 'All Projects' },
    { value: 'web' as const, label: 'Web Development' },
    { value: 'design' as const, label: 'UI/UX Design' },
  ];

  const skills = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Expert in React, TypeScript, and modern web frameworks. Building scalable, performant applications.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating intuitive, beautiful interfaces with strong focus on user experience and accessibility.',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Analytical approach to complex challenges, finding elegant solutions to technical problems.',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing applications for speed, accessibility, and best practices in modern web development.',
    },
  ];

  const services = [
    {
      icon: Code,
      title: 'Frontend Development',
      description: 'Building modern, responsive web applications with React, TypeScript, and cutting-edge technologies.',
      features: [
        'Single Page Applications (SPAs)',
        'Progressive Web Apps (PWAs)',
        'API Integration',
        'Performance Optimization',
        'Cross-browser Compatibility',
      ],
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating intuitive, beautiful interfaces that users love, with a focus on accessibility and usability.',
      features: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design',
        'Design Systems',
        'Usability Testing',
      ],
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Ensuring your website looks and works perfectly on all devices, from mobile phones to large desktop screens.',
      features: [
        'Mobile-First Approach',
        'Tablet Optimization',
        'Desktop Enhancement',
        'Touch-Friendly Interfaces',
        'Adaptive Layouts',
      ],
    },
    {
      icon: Zap,
      title: 'Performance & SEO',
      description: 'Optimizing your website for speed, search engines, and overall performance metrics.',
      features: [
        'Core Web Vitals Optimization',
        'SEO Best Practices',
        'Code Splitting & Lazy Loading',
        'Image Optimization',
        'Accessibility Compliance',
      ],
    },
  ];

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

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@lhawhalhe.dev',
      href: 'mailto:hello@lhawhalhe.dev',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'San Francisco, CA',
    },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/lhawhalhe', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/lhawhalhe', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/lhawhalhe', label: 'Twitter' },
    { icon: Dribbble, href: 'https://dribbble.com/lhawhalhe', label: 'Dribbble' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section id="home">
        <Hero />
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I'm a passionate Frontend Developer and UI/UX Designer with over 5 years of experience
              crafting beautiful, accessible web experiences. I believe in the power of clean code,
              intuitive design, and continuous learning.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="mb-20">
            <h3 className="text-3xl font-heading font-bold mb-8">What I Do</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl card-glass hover-lift"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <skill.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-xl font-heading font-semibold mb-2">
                    {skill.title}
                  </h4>
                  <p className="text-muted-foreground">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-3xl font-heading font-bold mb-8">My Journey</h3>
            <Timeline />
          </div>
        </div>
      </section>

      {/* Work/Projects Section */}
      <section id="work" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              My Work
            </h2>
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
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Services
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I offer a range of services to help bring your digital ideas to life.
              From initial concept to final deployment, I'm here to help.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <div
                key={index}
                className="p-8 rounded-xl card-glass hover-lift"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-2xl font-heading font-bold mb-3">
                  {service.title}
                </h3>

                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center p-12 rounded-2xl hero-gradient">
            <h3 className="text-3xl font-heading font-bold mb-4 text-white">
              Ready to Start Your Project?
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how I can help bring your vision to life with clean code
              and beautiful design.
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Blog
            </h2>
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

                <h3 className="text-2xl font-heading font-bold mb-3 hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>

          {/* Coming Soon */}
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
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have a project in mind or just want to chat? I'd love to hear from you.
              Fill out the form below or reach out through any of my social channels.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="p-8 rounded-xl card-glass">
                <h3 className="text-2xl font-heading font-bold mb-6">
                  Send me a message
                </h3>
                <ContactForm />
              </div>
            </div>

            {/* Contact Info & Social Links */}
            <div className="space-y-8">
              {/* Contact Information */}
              <div className="p-8 rounded-xl card-glass">
                <h4 className="text-xl font-heading font-bold mb-6">
                  Contact Information
                </h4>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="font-medium hover:text-primary transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="p-8 rounded-xl card-glass">
                <h4 className="text-xl font-heading font-bold mb-6">
                  Follow Me
                </h4>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-lg bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5 text-primary" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
