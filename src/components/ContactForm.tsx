import { useEffect, useState } from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  ContactValidationErrors,
  validateContactPayload,
} from '../utils/contactValidation';

interface ContactFormProps {
  initialPropertyInterest?: string;
  variant?: 'dark' | 'light';
}

interface SubmissionState {
  ok: boolean;
  referenceId?: string;
  persistedExternally?: boolean;
  message: string;
}

export function ContactForm({
  initialPropertyInterest = '',
  variant = 'light',
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyInterest, setPropertyInterest] = useState(
    initialPropertyInterest
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState | null>(null);

  useEffect(() => {
    if (initialPropertyInterest) {
      setPropertyInterest(initialPropertyInterest);
    }
  }, [initialPropertyInterest]);

  const isDark = variant === 'dark';

  const inputClasses = (hasError: boolean) =>
    `w-full px-4 py-3.5 text-sm border transition-colors focus:outline-none ${
      isDark
        ? `bg-[#111114] text-white placeholder:text-white/35 ${
            hasError
              ? 'border-[#FA3030]'
              : 'border-white/20 focus:border-white'
          }`
        : `bg-white text-[#0a0a0b] placeholder:text-black/40 ${
            hasError
              ? 'border-[#FA3030]'
              : 'border-black/20 focus:border-[#0a0a0b]'
          }`
    }`;

  const labelClasses = `block text-xs uppercase tracking-[0.16em] mb-2 ${
    isDark ? 'text-white/75' : 'text-black/75'
  }`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmission(null);

    const validation = validateContactPayload({
      name,
      email,
      phone,
      message,
      propertyInterest,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          propertyInterest,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmission({
          ok: false,
          message:
            data.message ||
            'Unable to process your inquiry. Please verify your details or call +1 (718) 916-1556.',
        });
      } else {
        setSubmission({
          ok: true,
          referenceId: data.referenceId,
          persistedExternally: Boolean(data.persistedExternally),
          message: data.message,
        });
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setSubmission({
        ok: false,
        message:
          'Network error while sending inquiry. Please call +1 (718) 916-1556 directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Consultation inquiry form"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={inputClasses(Boolean(errors.name))}
          />
          {errors.name && (
            <p
              id="error-name"
              role="alert"
              className="mt-1.5 text-xs text-[#FA3030]"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={inputClasses(Boolean(errors.email))}
          />
          {errors.email && (
            <p
              id="error-email"
              role="alert"
              className="mt-1.5 text-xs text-[#FA3030]"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Phone Number *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (212) 555-0199"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            className={inputClasses(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p
              id="error-phone"
              role="alert"
              className="mt-1.5 text-xs text-[#FA3030]"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-interest" className={labelClasses}>
            Inquiry Focus (Optional)
          </label>
          <input
            id="contact-interest"
            name="propertyInterest"
            type="text"
            value={propertyInterest}
            onChange={(e) => setPropertyInterest(e.target.value)}
            placeholder="Buying, selling, or showcase reference"
            className={inputClasses(false)}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClasses}>
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the neighborhoods, timing, or goals you have in mind."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={inputClasses(Boolean(errors.message))}
        />
        {errors.message && (
          <p
            id="error-message"
            role="alert"
            className="mt-1.5 text-xs text-[#FA3030]"
          >
            {errors.message}
          </p>
        )}
      </div>

      {submission && (
        <div
          role="status"
          className={`p-4 border text-sm flex items-start gap-3 ${
            submission.ok
              ? isDark
                ? 'border-white/25 bg-white/5 text-white'
                : 'border-black/20 bg-[#f7f6f3] text-[#0a0a0b]'
              : 'border-[#FA3030] bg-[#FA3030]/10 text-[#FA3030]'
          }`}
        >
          {submission.ok && (
            <CheckCircle2 className="w-5 h-5 text-[#FA3030] shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            {submission.referenceId && (
              <p className="font-mono-tabular text-xs uppercase tracking-[0.14em] opacity-70">
                Reference: {submission.referenceId}
              </p>
            )}
            <p>{submission.message}</p>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center bg-[#FA3030] hover:bg-[#dc2626] disabled:opacity-60 text-white text-xs font-medium uppercase tracking-[0.18em] px-8 py-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA3030]"
        >
          {submitting ? 'Validating Inquiry...' : 'Submit Consultation Request'}
        </button>

        <a
          href={BUSINESS_INFO.phoneHref}
          className={`inline-flex items-center justify-center gap-2 border px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 ${
            isDark
              ? 'border-white/25 text-white hover:border-white'
              : 'border-black/20 text-[#0a0a0b] hover:border-[#0a0a0b]'
          }`}
        >
          <Phone className="w-3.5 h-3.5 text-[#FA3030]" />
          <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
        </a>
      </div>
    </form>
  );
}
