import { Github, Linkedin, Twitter, Dribbble } from 'lucide-react';

export const Footer = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/lhawhalhe', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/lhawhalhe', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/lhawhalhe', label: 'Twitter' },
    { icon: Dribbble, href: 'https://dribbble.com/lhawhalhe', label: 'Dribbble' },
  ];

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-heading font-bold text-gradient mb-2">
              Lhawhalhe.dev
            </h3>
            <p className="text-sm text-muted-foreground">
              Crafting beautiful digital experiences
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>© {new Date().getFullYear()} Lhawhalhe. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
