'use client';
import { useState } from 'react';
import Button from '@/components/ui/Button';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  investorType: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  email?: string;
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.firstName.trim()) errors.firstName = 'First name is required';
  if (!data.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email';
  }
  return errors;
}

const inputClass =
  'w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400';

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', investorType: '', message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function set(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors(e => ({ ...e, [field]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStatus('submitting');
    try {
      const res = await fetch(
        `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: `${form.firstName} ${form.lastName}`,
            email: form.email,
            investorType: form.investorType,
            message: form.message,
          }),
        }
      );
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-8 text-center">
        <p className="text-teal-700 font-bold text-lg mb-2">Message sent!</p>
        <p className="text-teal-600 text-sm">We&apos;ll be in touch within 1 business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <input
            className={inputClass}
            placeholder="First Name"
            value={form.firstName}
            onChange={e => set('firstName', e.target.value)}
          />
          {errors.firstName && (
            <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
          )}
        </div>
        <input
          className={inputClass}
          placeholder="Last Name"
          value={form.lastName}
          onChange={e => set('lastName', e.target.value)}
        />
      </div>

      <div>
        <input
          className={inputClass}
          placeholder="Email Address"
          type="email"
          value={form.email}
          onChange={e => set('email', e.target.value)}
        />
        {errors.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <select
        className={inputClass}
        value={form.investorType}
        onChange={e => set('investorType', e.target.value)}
      >
        <option value="">Investor Type (select one)</option>
        <option value="accredited">Accredited Investor</option>
        <option value="non-accredited">Non-Accredited Investor</option>
        <option value="unsure">Not Sure Yet</option>
      </select>

      <textarea
        className={`${inputClass} h-32 resize-none`}
        placeholder="Your message..."
        value={form.message}
        onChange={e => set('message', e.target.value)}
      />

      {status === 'error' && (
        <p className="text-red-500 text-sm">Something went wrong. Please try again or email us directly.</p>
      )}

      <Button type="submit" variant="primary" disabled={status === 'submitting'} className="text-base py-3.5">
        {status === 'submitting' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}
