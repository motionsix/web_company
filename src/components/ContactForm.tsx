import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { useLang } from '../contexts/useLang';
import { tx } from '../data/translations';

// Zod validation schema
const createContactSchema = (lang: 'th' | 'en') => z.object({
  name: z.string().min(1, { message: tx.contact.form.validation.nameRequired[lang] }),
  email: z.string()
    .min(1, { message: tx.contact.form.validation.emailRequired[lang] })
    .email({ message: tx.contact.form.validation.emailInvalid[lang] }),
  phone: z.string().optional(),
  projectType: z.string().optional(),
  budget: z.string().optional(),
  message: z.string()
    .min(10, { message: tx.contact.form.validation.messageMin[lang] }),
});

type ContactFormData = z.infer<ReturnType<typeof createContactSchema>>;

function ContactForm() {
  const { lang } = useLang();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ContactFormData>({
    resolver: zodResolver(createContactSchema(lang)),
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const projectTypes = [
    { value: 'immersive', label: tx.contact.form.projectTypes.immersive[lang] },
    { value: 'interactive', label: tx.contact.form.projectTypes.interactive[lang] },
    { value: 'digital', label: tx.contact.form.projectTypes.digital[lang] },
    { value: 'event', label: tx.contact.form.projectTypes.event[lang] },
    { value: 'other', label: tx.contact.form.projectTypes.other[lang] },
  ];

  const handleSelectProjectType = (value: string) => {
    setSelectedProjectType(value);
    setValue('projectType', value);
    setIsDropdownOpen(false);
  };

  const onSubmit = async (data: ContactFormData) => {
    setStatus('sending');

    try {
      // EmailJS configuration
      // Replace with your actual EmailJS credentials
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          from_email: data.email,
          phone: data.phone || 'Not provided',
          project_type: data.projectType || 'Not specified',
          budget: data.budget || 'Not specified',
          message: data.message,
          to_email: 'motionsixstudio@gmail.com',
        },
        publicKey
      );

      setStatus('success');
      reset();
      setSelectedProjectType('');

      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Email sending failed:', error);
      setStatus('error');

      // Reset error message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.name[lang]} <span className="text-error">*</span>
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            placeholder={tx.contact.form.placeholders.name[lang]}
            className={`input input-bordered w-full bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-colors ${
              errors.name ? 'border-error' : ''
            }`}
            disabled={status === 'sending'}
          />
          {errors.name && (
            <p className="mt-1.5 text-sm text-error montserrat-400">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.email[lang]} <span className="text-error">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder={tx.contact.form.placeholders.email[lang]}
            className={`input input-bordered w-full bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-colors ${
              errors.email ? 'border-error' : ''
            }`}
            disabled={status === 'sending'}
          />
          {errors.email && (
            <p className="mt-1.5 text-sm text-error montserrat-400">{errors.email.message}</p>
          )}
        </div>

        {/* Phone (optional) */}
        <div>
          <label htmlFor="phone" className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.phone[lang]}
          </label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            placeholder={tx.contact.form.placeholders.phone[lang]}
            className="input input-bordered w-full bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-colors"
            disabled={status === 'sending'}
          />
        </div>

        {/* Project Type - Custom Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <label className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.projectType[lang]}
          </label>
          <input type="hidden" {...register('projectType')} value={selectedProjectType} />

          {/* Dropdown Button */}
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            disabled={status === 'sending'}
            className="w-full input input-bordered bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-all duration-200 flex items-center justify-between text-left disabled:opacity-50 disabled:cursor-not-allowed hover:border-info/50"
          >
            <span className={selectedProjectType ? 'text-base-content' : 'text-base-content/40'}>
              {selectedProjectType
                ? projectTypes.find(pt => pt.value === selectedProjectType)?.label
                : (lang === 'th' ? 'เลือกประเภทโปรเจกต์' : 'Select project type')}
            </span>
            <svg
              className={`w-4 h-4 text-base-content/50 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute z-50 w-full mt-2 bg-base-100 border border-base-content/10 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              {projectTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => handleSelectProjectType(type.value)}
                  className={`w-full px-4 py-3 text-left montserrat-400 transition-all duration-200 hover:bg-info/10 hover:text-info ${
                    selectedProjectType === type.value
                      ? 'bg-info/10 text-info font-medium'
                      : 'text-base-content'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{type.label}</span>
                    {selectedProjectType === type.value && (
                      <svg className="w-5 h-5 text-info" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Budget (optional) */}
        <div>
          <label htmlFor="budget" className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.budget[lang]}
          </label>
          <input
            id="budget"
            type="text"
            {...register('budget')}
            placeholder={lang === 'th' ? 'เช่น 100,000 - 500,000 บาท' : 'e.g. ฿100,000 - ฿500,000'}
            className="input input-bordered w-full bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-colors"
            disabled={status === 'sending'}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm montserrat-500 text-base-content mb-2">
            {tx.contact.form.message[lang]} <span className="text-error">*</span>
          </label>
          <textarea
            id="message"
            {...register('message')}
            placeholder={tx.contact.form.placeholders.message[lang]}
            rows={5}
            className={`textarea textarea-bordered w-full bg-base-200/50 border-base-content/10 focus:border-info focus:outline-none transition-colors resize-none ${
              errors.message ? 'border-error' : ''
            }`}
            disabled={status === 'sending'}
          />
          {errors.message && (
            <p className="mt-1.5 text-sm text-error montserrat-400">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-lg w-full montserrat-500 text-base bg-linear-to-r from-info to-info/80 text-white border-0 shadow-lg shadow-info/25 hover:shadow-xl hover:shadow-info/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                {tx.contact.form.sending[lang]}
              </>
            ) : (
              tx.contact.form.send[lang]
            )}
          </button>
        </div>

        {/* Status Messages */}
        {status === 'success' && (
          <div className="alert alert-success shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="montserrat-400">{tx.contact.form.success[lang]}</span>
          </div>
        )}

        {status === 'error' && (
          <div className="alert alert-error shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="montserrat-400">{tx.contact.form.error[lang]}</span>
          </div>
        )}
      </form>
    </div>
  );
}

export default ContactForm;
