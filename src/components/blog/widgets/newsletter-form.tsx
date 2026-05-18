'use client';

import { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { newsletterService } from '@/services/newsletter.service';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface NewsletterFormProps {
  variant?: 'card' | 'hero';
  className?: string;
}

export function NewsletterForm({ variant = 'card', className }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      await newsletterService.subscribe({
        email: email.trim(),
        source: variant === 'hero' ? 'homepage' : 'sidebar',
      });
      toast.success('You are subscribed!');
      setEmail('');
    } catch {
      toast.error('Subscription failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (variant === 'hero') {
    return (
      <form
        onSubmit={handleSubmit}
        className={cn('mx-auto flex max-w-lg flex-col gap-3 sm:flex-row', className)}
      >
        <Input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 flex-1 border-white/30 bg-white/10 text-white placeholder:text-blue-100"
          required
        />
        <Button
          type="submit"
          size="lg"
          disabled={loading}
          className="shrink-0 bg-white text-blue-700 hover:bg-blue-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Subscribe'}
        </Button>
      </form>
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 p-5 text-white shadow-md',
        className
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <Mail className="h-5 w-5" />
        <h3 className="font-semibold">Newsletter</h3>
      </div>
      <p className="mb-4 text-sm text-blue-100">Get the latest articles in your inbox.</p>
      <form onSubmit={handleSubmit} className="space-y-2">
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-white/20 bg-white/10 text-white placeholder:text-blue-200"
          required
        />
        <Button
          type="submit"
          className="w-full bg-white text-blue-700 hover:bg-blue-50"
          disabled={loading}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Subscribe'}
        </Button>
      </form>
    </div>
  );
}
