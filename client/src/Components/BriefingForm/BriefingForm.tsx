import { useMemo, useState } from 'react';
import { useForm, useWatch, type SubmitHandler } from 'react-hook-form';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CalendarDays, Check, ChevronDown, Clock, Globe } from 'lucide-react';
import { logAnalyticsEvent } from '../../GoogeAnalytics';
import { bookingRoleFromParam } from '../../Common/csuiteRoles';
import {
  BRIEFING_ACTION,
  DEFAULT_TIME,
  ROLE_OPTIONS,
  SKU_RANGE_OPTIONS,
  TIME_SLOTS,
  formatDayChip,
  formatSlotLong,
  formatTimeChip,
  isPersonalEmail,
  nextBusinessDays,
  slotToDate,
  timeZoneAbbr,
  toDateKey,
  visitorTimeZone,
} from './briefingSlots';
import './BriefingForm.css';

type BriefingValues = {
  name: string;
  email: string;
  company: string;
  role: string;
  skuRange: string;
  phone: string;
  date: string;
  time: string;
};

type BriefingFormProps = {
  /** Where the form lives; recorded in analytics and in the booking notes. */
  source: 'book-demo' | 'pricing';
  /** Optional id prefix so two forms on one page never share input ids. */
  idPrefix?: string;
};

const ENDPOINT = '/api/book-demo';
const DAYS_SHOWN = 10;

/**
 * The single "Book a 30-min briefing" form, shared by /book-demo and /pricing.
 * Weekdays only, times in the visitor's time zone, slot sent as UTC + tz name.
 */
const BriefingForm = ({ source, idPrefix = source }: BriefingFormProps) => {
  const days = useMemo(() => nextBusinessDays(DAYS_SHOWN), []);
  const tz = useMemo(() => visitorTimeZone(), []);
  const tzAbbr = useMemo(() => timeZoneAbbr(tz, days[0]), [tz, days]);
  const formId = `briefing_form_${source}`;
  // /book-demo?role=cfo (from the C-Suite role tabs) pre-fills the Role field.
  const [searchParams] = useSearchParams();
  const prefilledRole = bookingRoleFromParam(searchParams.get('role'));

  const [isLoading, setIsLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [booked, setBooked] = useState<Date | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<BriefingValues>({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      role: prefilledRole,
      skuRange: '',
      phone: '+1 ',
      date: toDateKey(days[0]), // next business day
      time: DEFAULT_TIME,
    },
  });

  const selectedDate = useWatch({ control, name: 'date' });
  const selectedTime = useWatch({ control, name: 'time' });
  const id = (name: string) => `${idPrefix}-${name}`;

  const onSubmit: SubmitHandler<BriefingValues> = async (values) => {
    const slot = slotToDate(values.date, values.time);
    const slotUtc = slot.toISOString();
    const phone = values.phone.trim() === '+1' ? '' : values.phone.trim();
    const skuRange = values.skuRange || 'Not given';

    const payload = {
      // New booking fields
      name: values.name.trim(),
      email: values.email.trim(), // work email
      company: values.company.trim(),
      role: values.role,
      skuRange,
      phone,
      slotUtc,
      tz,
      source,
      // Fields the existing backend reads and stores
      date: slot.toLocaleDateString('en-GB'), // dd/mm/yyyy, visitor's local date
      time: values.time, // HH:mm, visitor's local time
      timeZone: tz,
      skuQuantity: skuRange,
      addedon: new Date().toLocaleDateString('en-GB'),
      notes: `Role: ${values.role} | SKU range: ${skuRange} | Slot (UTC): ${slotUtc} | Visitor time zone: ${tz} | Source: ${source}`,
    };

    setIsLoading(true);
    logAnalyticsEvent('form_submit', { form_id: formId, form_name: BRIEFING_ACTION, form_destination: ENDPOINT });
    try {
      const res = await axios.post(`${window.location.origin}${ENDPOINT}`, payload);
      if (res.status >= 200 && res.status < 300) {
        setBooked(slot);
        reset();
        logAnalyticsEvent('form_success', { form_id: formId, form_name: BRIEFING_ACTION, form_destination: ENDPOINT });
      } else {
        throw new Error(`Unexpected status ${res.status}`);
      }
    } catch (error) {
      // The server also refuses BLOCKED_DATES (e.g. a stale tab left open over a holiday).
      const blocked = axios.isAxiosError(error) && error.response?.data?.code === 'BLOCKED_DATE';
      toast.error(
        blocked
          ? 'That day is not available. Please pick another weekday.'
          : 'We could not send your request. Please try again in a moment.'
      );
      logAnalyticsEvent('form_error', {
        form_id: formId,
        form_name: BRIEFING_ACTION,
        error_message: error instanceof Error ? error.message : String(error),
        error_type: blocked ? 'blocked_date' : 'network_error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (booked) {
    return (
      <div className="briefing-form__success" role="status" aria-live="polite">
        <span className="briefing-form__success-icon" aria-hidden="true">
          <Check size={20} strokeWidth={2.5} />
        </span>
        <div>
          <p className="briefing-form__success-title">Request received</p>
          <p className="briefing-form__success-text">
            {formatSlotLong(booked)} ({tzAbbr || tz}). We will confirm by email.
          </p>
        </div>
      </div>
    );
  }

  const fieldError = (name: keyof BriefingValues) =>
    errors[name] ? (
      <span className="briefing-form__error" id={id(`${name}-error`)} role="alert">
        {errors[name]?.message}
      </span>
    ) : null;

  return (
    <form
      className="briefing-form"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onFocus={() => {
        if (!started) {
          setStarted(true);
          logAnalyticsEvent('form_start', { form_id: formId, form_name: BRIEFING_ACTION, form_destination: ENDPOINT });
        }
      }}
    >
      <div className="briefing-form__grid">
        <div className="briefing-form__field">
          <label htmlFor={id('name')}>Name</label>
          <input
            id={id('name')}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            {...register('name', { required: 'Please enter your name.' })}
          />
          {fieldError('name')}
        </div>

        <div className="briefing-form__field">
          <label htmlFor={id('email')}>Work email</label>
          <input
            id={id('email')}
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={!!errors.email}
            {...register('email', {
              required: 'Please enter your work email.',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, message: 'Please enter a valid email address.' },
              validate: (v) =>
                !isPersonalEmail(v) || 'Please use your work email, so we can send the pilot scope to your team.',
            })}
          />
          {fieldError('email')}
        </div>

        <div className="briefing-form__field">
          <label htmlFor={id('company')}>Company</label>
          <input
            id={id('company')}
            type="text"
            autoComplete="organization"
            placeholder="Company name"
            aria-invalid={!!errors.company}
            {...register('company', { required: 'Please enter your company.' })}
          />
          {fieldError('company')}
        </div>

        <div className="briefing-form__field">
          <label htmlFor={id('role')}>Role</label>
          <div className="briefing-form__select">
            <select id={id('role')} aria-invalid={!!errors.role} {...register('role', { required: 'Please choose your role.' })}>
              <option value="" disabled>
                Choose your role
              </option>
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </div>
          {fieldError('role')}
        </div>

        <div className="briefing-form__field">
          <label htmlFor={id('skuRange')}>
            SKU range <span className="briefing-form__optional">(optional)</span>
          </label>
          <div className="briefing-form__select">
            <select id={id('skuRange')} {...register('skuRange')}>
              <option value="">Choose a range</option>
              {SKU_RANGE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown size={18} aria-hidden="true" />
          </div>
        </div>

        <div className="briefing-form__field">
          <label htmlFor={id('phone')}>
            Phone <span className="briefing-form__optional">(optional)</span>
          </label>
          <input
            id={id('phone')}
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register('phone', {
              validate: (v) => {
                const t = v.trim();
                return t === '' || t === '+1' || /^\+?[0-9\s\-().]{7,20}$/.test(t) || 'Please enter a valid phone number.';
              },
            })}
          />
          {fieldError('phone')}
        </div>
      </div>

      {/* Slot picker — weekdays only, in the visitor's time zone */}
      <fieldset className="briefing-form__slots">
        <legend className="briefing-form__slots-title">Choose a weekday time</legend>

        <p className="briefing-form__slots-label">
          <CalendarDays size={16} aria-hidden="true" /> Day
        </p>
        <div className="briefing-form__chips briefing-form__chips--days" role="radiogroup" aria-label="Day">
          {days.map((d) => {
            const key = toDateKey(d);
            const { weekday, day } = formatDayChip(d);
            return (
              <label key={key} className={`briefing-form__chip${selectedDate === key ? ' is-selected' : ''}`}>
                <input type="radio" value={key} {...register('date', { required: true })} />
                <span className="briefing-form__chip-top">{weekday}</span>
                <span className="briefing-form__chip-main">{day}</span>
              </label>
            );
          })}
        </div>

        <p className="briefing-form__slots-label">
          <Clock size={16} aria-hidden="true" /> Time
        </p>
        <div className="briefing-form__chips briefing-form__chips--times" role="radiogroup" aria-label="Time">
          {TIME_SLOTS.map((t) => (
            <label key={t} className={`briefing-form__chip${selectedTime === t ? ' is-selected' : ''}`}>
              <input type="radio" value={t} {...register('time', { required: true })} />
              <span className="briefing-form__chip-main">{formatTimeChip(t)}</span>
            </label>
          ))}
        </div>

        <p className="briefing-form__tz">
          <Globe size={16} aria-hidden="true" />
          Shown in your time zone: <strong>{tz.replace(/_/g, ' ')}</strong>
          {tzAbbr && <span className="briefing-form__tz-abbr">({tzAbbr})</span>}
        </p>
      </fieldset>

      <button type="submit" className="briefing-form__submit" disabled={isLoading}>
        {isLoading ? 'Sending…' : BRIEFING_ACTION}
      </button>
    </form>
  );
};

export default BriefingForm;
