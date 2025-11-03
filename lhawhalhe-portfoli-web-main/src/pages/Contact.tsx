import { ContactForm } from '@/components/ContactForm';
import { Mail, MapPin, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'onabiyiabdulsamod@gmail.com',
      href: 'mailto:hello@lhawhalhe.dev',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Ijebu-ode, Nigeria',
    },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/lhawhalhe', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/lhawhalhe', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/lhawhalhe', label: 'Twitter' },
    { icon: Dribbble, href: 'https://dribbble.com/lhawhalhe', label: 'Dribbble' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have a project in mind or just want to chat? I'd love to hear from you.
            Fill out the form below or reach out through any of my social channels.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="p-8 rounded-xl card-glass">
              <h2 className="text-2xl font-heading font-bold mb-6">
                Send me a message
              </h2>
              <ContactForm />
            </div>
          </div>

          {/* Contact Info & Social Links */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="p-8 rounded-xl card-glass">
              <h3 className="text-xl font-heading font-bold mb-6">
                Contact Information
              </h3>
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
              <h3 className="text-xl font-heading font-bold mb-6">
                Follow Me
              </h3>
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
    </div>
  );
};

export default Contact;
