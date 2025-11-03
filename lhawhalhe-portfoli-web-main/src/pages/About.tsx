import { Timeline } from '@/components/Timeline';
import { Code2, Palette, Lightbulb, Zap } from 'lucide-react';

const About = () => {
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

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            About Me
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            I'm a passionate Frontend Developer and UI/UX Designer with over 5 years of experience
            crafting beautiful, accessible web experiences. I believe in the power of clean code,
            intuitive design, and continuous learning.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-heading font-bold mb-8">What I Do</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="p-6 rounded-xl card-glass hover-lift"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">
                  {skill.title}
                </h3>
                <p className="text-muted-foreground">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-3xl font-heading font-bold mb-8">My Journey</h2>
          <Timeline />
        </div>
      </div>
    </div>
  );
};

export default About;
