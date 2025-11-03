import { Code, Palette, Smartphone, Zap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Services = () => {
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

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Services
          </h1>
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

              <h2 className="text-2xl font-heading font-bold mb-3">
                {service.title}
              </h2>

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

        {/* CTA Section */}
        <div className="text-center p-12 rounded-2xl hero-gradient">
          <h2 className="text-3xl font-heading font-bold mb-4 text-white">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your vision to life with clean code
            and beautiful design.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">
              Get in Touch
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Services;
