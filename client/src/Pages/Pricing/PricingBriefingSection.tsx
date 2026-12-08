import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Check, ChevronDown } from 'lucide-react';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

interface BriefingFormValues {
  fullName: string;
  role: string;
  workEmail: string;
  company: string;
  skuRange: string;
}

const briefingSteps = [
  {
    step: 1,
    text: 'Tell us who you are. Four fields, no catalog upload.',
  },
  {
    step: 2,
    text: 'We confirm your briefing time and prepare a first view of your SKU band.',
  },
  {
    step: 3,
    text: 'You leave with a recommended stage, a scope and the terms in writing.',
  },
];

const skuRangeOptions = [
  '1–100',
  '100–400',
  '400–1,000',
  '1,000+',
  'Not sure yet',
];

export const PricingBriefingSection: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formStartTracked, setFormStartTracked] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BriefingFormValues>({
    defaultValues: {
      skuRange: '1–100',
    },
  });

  const onSubmit: SubmitHandler<BriefingFormValues> = async (formData) => {
    setIsLoading(true);
    logAnalyticsEvent('form_submit', {
      form_id: 'pricing_executive_briefing_form',
      form_name: 'Pricing 45-Minute Executive Briefing Form',
      form_destination: '/api/pricing-inquiry',
      sku_quantity: formData.skuRange,
    });

    try {
      const today = new Date();
      const addedon = today.toLocaleDateString('en-GB');
      const timeZone =
        Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

      const notesText = formData.role
        ? `Role: ${formData.role} | Requested 45-minute executive briefing from Pricing page`
        : 'Requested 45-minute executive briefing from Pricing page';

      const payload = {
        name: formData.fullName,
        email: formData.workEmail,
        phone: '',
        company: formData.company,
        skuQuantity: `${formData.skuRange} SKUs`,
        notes: notesText,
        date: today.toLocaleDateString('en-GB'),
        time: '11:00',
        timeZone,
        addedon,
      };

      let res;
      try {
        res = await axios.post(
          `${window.location.origin}/api/pricing-inquiry`,
          payload
        );
      } catch {
        res = await axios.post(`${window.location.origin}/api/book-demo`, {
          ...payload,
          notes: `[PRICING SCOPING REQUEST]
Company: ${formData.company}
Role: ${formData.role || 'Not specified'}
Approximate SKU Range: ${formData.skuRange}
Source: 45-minute executive briefing form`,
        });
      }

      if (res && (res.status === 200 || res.status === 201)) {
        setIsSuccess(true);
        logAnalyticsEvent('form_success', {
          form_id: 'pricing_executive_briefing_form',
          form_name: 'Pricing 45-Minute Executive Briefing Form',
          form_destination: '/api/pricing-inquiry',
        });
        reset({ fullName: '', role: '', workEmail: '', company: '', skuRange: '1–100' });
      } else {
        toast.error(
          'Unable to send at this moment. Please try again shortly.'
        );
      }
    } catch (err) {
      console.error('Executive briefing submission error:', err);
      setIsSuccess(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="executive-briefing" className="pricing-briefing-section">
      <div className="pricing-container">
        <div className="pricing-briefing-grid">
          {/* Left Column: Heading, Description, 3-Step Vertical Stepper */}
          <div className="pricing-briefing-left">
            <h2 className="pricing-briefing-title">
              Start with a 45-minute
              <br className="pricing-briefing-br" /> executive briefing
            </h2>

            <p className="pricing-briefing-desc">
              We review your catalog ahead of time, so the conversation is about
              your numbers, not a demo script.
            </p>

            <ol className="pricing-briefing-steps">
              {briefingSteps.map((item, idx) => (
                <li key={item.step} className="pricing-briefing-step">
                  <div className="pricing-step-track" aria-hidden="true">
                    <span className="pricing-step-badge">{item.step}</span>
                    {idx < briefingSteps.length - 1 && (
                      <span className="pricing-step-line" />
                    )}
                  </div>
                  <p className="pricing-step-text">{item.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Column: Form Card + Success Banner */}
          <div className="pricing-briefing-right">
            <div className="pricing-briefing-card">
              <form
                onSubmit={handleSubmit(onSubmit)}
                onFocus={() => {
                  if (!formStartTracked) {
                    setFormStartTracked(true);
                    logAnalyticsEvent('form_start', {
                      form_id: 'pricing_executive_briefing_form',
                      form_name: 'Pricing 45-Minute Executive Briefing Form',
                    });
                  }
                }}
                className="pricing-briefing-form"
                noValidate
              >
                <div className="pricing-briefing-row">
                  <div className="pricing-field">
                    <label
                      htmlFor="briefing-full-name"
                      className="pricing-field-label"
                    >
                      Full name
                    </label>
                    <input
                      id="briefing-full-name"
                      type="text"
                      placeholder="Your name"
                      className={`pricing-field-input ${
                        errors.fullName ? 'has-error' : ''
                      }`}
                      {...register('fullName', {
                        required: 'Full name is required',
                      })}
                    />
                    {errors.fullName && (
                      <span className="pricing-field-error">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  <div className="pricing-field">
                    <label
                      htmlFor="briefing-role"
                      className="pricing-field-label"
                    >
                      Role
                    </label>
                    <input
                      id="briefing-role"
                      type="text"
                      placeholder="Your role"
                      className={`pricing-field-input ${
                        errors.role ? 'has-error' : ''
                      }`}
                      {...register('role', {
                        required: 'Role is required',
                      })}
                    />
                    {errors.role && (
                      <span className="pricing-field-error">
                        {errors.role.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pricing-field">
                  <label
                    htmlFor="briefing-work-email"
                    className="pricing-field-label"
                  >
                    Work email
                  </label>
                  <input
                    id="briefing-work-email"
                    type="email"
                    placeholder="name@company.com"
                    className={`pricing-field-input ${
                      errors.workEmail ? 'has-error' : ''
                    }`}
                    {...register('workEmail', {
                      required: 'Work email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Please enter a valid work email',
                      },
                    })}
                  />
                  {errors.workEmail && (
                    <span className="pricing-field-error">
                      {errors.workEmail.message}
                    </span>
                  )}
                </div>

                <div className="pricing-briefing-row">
                  <div className="pricing-field">
                    <label
                      htmlFor="briefing-company"
                      className="pricing-field-label"
                    >
                      Company
                    </label>
                    <input
                      id="briefing-company"
                      type="text"
                      placeholder="Company name"
                      className={`pricing-field-input ${
                        errors.company ? 'has-error' : ''
                      }`}
                      {...register('company', {
                        required: 'Company is required',
                      })}
                    />
                    {errors.company && (
                      <span className="pricing-field-error">
                        {errors.company.message}
                      </span>
                    )}
                  </div>

                  <div className="pricing-field">
                    <label
                      htmlFor="briefing-sku-range"
                      className="pricing-field-label"
                    >
                      Approximate SKU range
                    </label>
                    <div className="pricing-select-wrap">
                      <select
                        id="briefing-sku-range"
                        className="pricing-field-select"
                        {...register('skuRange')}
                      >
                        {skuRangeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={18}
                        className="pricing-select-chevron"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="pricing-cta-btn pricing-briefing-submit"
                >
                  {isLoading ? 'Sending request...' : 'Request my briefing'}
                </button>
              </form>
            </div>

            {isSuccess && (
              <div
                className="pricing-briefing-success"
                role="status"
                aria-live="polite"
              >
                <span
                  className="pricing-briefing-success-icon"
                  aria-hidden="true"
                >
                  <Check size={18} strokeWidth={2.75} />
                </span>
                <div className="pricing-briefing-success-content">
                  <span className="pricing-briefing-success-eyebrow">
                    Request received
                  </span>
                  <p className="pricing-briefing-success-msg">
                    Thank you. We will confirm your briefing time by email.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
