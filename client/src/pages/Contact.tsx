import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Mail, MapPin, Github, Linkedin, Twitter, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { personalInfo } from '@/lib/data';
import { apiRequest } from '@/lib/queryClient';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const socialLinks = [
  { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await apiRequest('POST', '/api/contact', data);
      setSubmitStatus('success');
      form.reset();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="min-h-screen pt-24 pb-16 px-4"
      style={{ background: 'var(--bg)' }}
      data-testid="page-contact"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-16 text-center">
          <span 
            className="font-mono text-sm uppercase tracking-wider"
            style={{ color: 'var(--neon-pink)' }}
          >
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Let's Build<br />
            <span style={{ color: 'var(--neon-cyan)' }}>Something Great</span>
          </h1>
          <p 
            className="mt-4 max-w-2xl mx-auto"
            style={{ color: 'var(--muted-text)' }}
          >
            Have a project in mind? I'd love to hear about it. 
            Send me a message and let's start a conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <div 
              className="p-8 rounded-xl gradient-border"
            >
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-sm" style={{ color: 'var(--neon-cyan)' }}>
                          Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className="font-mono"
                            style={{
                              background: 'rgba(255, 255, 255, 0.03)',
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                            data-testid="input-name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-sm" style={{ color: 'var(--neon-cyan)' }}>
                          Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            className="font-mono"
                            style={{
                              background: 'rgba(255, 255, 255, 0.03)',
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                            data-testid="input-email"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-sm" style={{ color: 'var(--neon-cyan)' }}>
                          Message
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project..."
                            className="font-mono min-h-[150px] resize-none"
                            style={{
                              background: 'rgba(255, 255, 255, 0.03)',
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            }}
                            data-testid="input-message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full font-mono"
                    disabled={isSubmitting}
                    style={{
                      background: 'var(--neon-pink)',
                      color: '#000',
                      boxShadow: '0 0 30px rgba(255, 0, 200, 0.4)',
                    }}
                    data-testid="button-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>

                  {submitStatus === 'success' && (
                    <div 
                      className="flex items-center gap-2 p-4 rounded-lg"
                      style={{ 
                        background: 'rgba(168, 255, 0, 0.1)',
                        border: '1px solid var(--neon-lime)'
                      }}
                      data-testid="success-message"
                    >
                      <CheckCircle className="w-5 h-5" style={{ color: 'var(--neon-lime)' }} />
                      <span style={{ color: 'var(--neon-lime)' }}>
                        Message sent successfully! I'll get back to you soon.
                      </span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div 
                      className="flex items-center gap-2 p-4 rounded-lg"
                      style={{ 
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid #ef4444'
                      }}
                      data-testid="error-message"
                    >
                      <AlertCircle className="w-5 h-5 text-red-500" />
                      <span className="text-red-500">
                        Something went wrong. Please try again.
                      </span>
                    </div>
                  )}
                </form>
              </Form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div 
              className="p-6 rounded-xl"
              style={{ 
                background: 'var(--panel)',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <h3 
                className="font-mono text-sm font-semibold uppercase tracking-wider mb-4"
                style={{ color: 'var(--neon-pink)' }}
              >
                Contact Info
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ background: 'rgba(0, 229, 255, 0.1)' }}
                  >
                    <Mail className="w-5 h-5" style={{ color: 'var(--neon-cyan)' }} />
                  </div>
                  <a 
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm hover:underline"
                    style={{ color: 'var(--neon-cyan)' }}
                    data-testid="contact-email"
                  >
                    {personalInfo.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ background: 'rgba(168, 255, 0, 0.1)' }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: 'var(--neon-lime)' }} />
                  </div>
                  <span className="text-sm" style={{ color: 'var(--muted-text)' }}>
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl"
              style={{ 
                background: 'var(--panel)',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <h3 
                className="font-mono text-sm font-semibold uppercase tracking-wider mb-4"
                style={{ color: 'var(--neon-pink)' }}
              >
                Follow Me
              </h3>
              
              <div className="flex gap-4">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg transition-all duration-200 hover-elevate"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--muted-text)'
                    }}
                    aria-label={label}
                    data-testid={`social-${label.toLowerCase()}`}
                  >
                    <Icon className="w-6 h-6 hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div 
              className="p-6 rounded-xl"
              style={{ 
                background: 'linear-gradient(135deg, rgba(255,0,200,0.1), rgba(0,229,255,0.1))',
                border: '1px solid rgba(255, 255, 255, 0.05)'
              }}
            >
              <h3 
                className="font-mono text-sm font-semibold uppercase tracking-wider mb-2"
                style={{ color: 'var(--neon-cyan)' }}
              >
                Response Time
              </h3>
              <p className="text-sm" style={{ color: 'var(--muted-text)' }}>
                I typically respond within 24-48 hours. For urgent inquiries, 
                feel free to reach out on LinkedIn.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
