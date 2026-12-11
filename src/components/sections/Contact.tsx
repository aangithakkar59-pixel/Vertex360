import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Deployed Google Apps Script Web App URL (overridable via VITE_GOOGLE_SHEET_URL)
const GOOGLE_SHEET_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEET_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbyTA91rqTf9TctPVMJK3-GUSkuNESyE-NH4F_C7ZZLH20jgfK8R1zJ7gcIPzLqSURyNqg/exec';

interface ContactFormState {
  name: string;
  email: string;
  project: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  email: '',
  project: '',
  message: '',
};

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText('info@vertex360.in');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard access is blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!GOOGLE_SHEET_WEBHOOK_URL) {
      setStatus('error');
      setErrorMsg(
        'Form endpoint is not configured yet. Please email us directly at info@vertex360.in.'
      );
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setErrorMsg('');

    try {
      const payload = new URLSearchParams({
        name: formData.name.trim(),
        email: formData.email.trim(),
        project: formData.project.trim(),
        message: formData.message.trim(),
        submittedAt: new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      });

      const response = await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
        method: 'POST',
        body: payload,
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const result = await response.json().catch(() => ({ result: 'success' }));
      if (result?.result === 'error') {
        throw new Error(result.message || 'Unable to save entry.');
      }

      setStatus('success');
      setFormData(INITIAL_FORM);
    } catch {
      setStatus('error');
      setErrorMsg(
        'Could not send message right now. Please try again or email info@vertex360.in directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="max-w-md">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Let's Build Your <br />
                <span className="text-primary">Next Project together.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-12">
                Have a project in mind? Reach out to us for a precise estimation 
                and see how we can streamline your tendering process.
              </p>

              <div className="space-y-8">
                <div className="flex items-center justify-between gap-4 p-3 -m-3 rounded-2xl hover:bg-white/5 transition-colors group">
                  <a
                    href="mailto:info@vertex360.in?subject=Project%20Estimation%20Inquiry%20-%20Vertex360"
                    className="flex items-center space-x-4 flex-1 min-w-0"
                  >
                    <div className="w-12 h-12 shrink-0 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-mono uppercase tracking-widest text-gray-500">Email Us</p>
                      <span className="text-xl font-bold text-white group-hover:text-primary transition-colors block truncate">
                        info@vertex360.in
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    aria-label="Copy info@vertex360.in"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-primary/20 text-gray-400 hover:text-white transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-dark p-8 md:p-12 rounded-[2.5rem] border-white/5"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Full Name</Label>
                  <Input 
                    id="name" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="John Doe" 
                    className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Email Address</Label>
                  <Input 
                    id="email" 
                    name="email"
                    type="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="john@example.com" 
                    className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="project" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Project Type</Label>
                <Input 
                  id="project" 
                  name="project"
                  required
                  value={formData.project}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="Joinery / Construction / etc." 
                  className="bg-white/5 border-white/10 focus:border-primary/50 text-white h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-400 font-mono text-xs uppercase tracking-widest">Message</Label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="Tell us about your requirements..."
                  className="w-full bg-white/5 border-white/10 rounded-lg p-4 focus:outline-none focus:border-primary/50 text-white transition-colors"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl h-14 font-bold text-md group disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    Sending... <Loader2 className="ml-2 w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </Button>

              {status === 'success' && (
                <div className="flex items-start gap-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>Thank you! Your message has been sent and recorded. Our team will reach out shortly.</span>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-3 rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 text-sm text-amber-200">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
