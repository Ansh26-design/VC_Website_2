import axios from 'axios';
import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { validateForm } from '../../utils/formValidationBookDemo';
import type { RootState } from '../../Redux/Store';
import { useDocumentMetadata } from '../../utils/useDocumentMetadata';
import { ROUTES_METADATA } from '../../Common/routesMetadata';
import { ASSETS_URL } from '../../Common/constants';
import Container from '../../Components/UI/Container';

import './bookDemo.css';
import { toast } from 'react-toastify';
import { logAnalyticsEvent } from '../../GoogeAnalytics';

type FormValues = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  timeZone: string;
};

const CheckIcon = () => (
  <svg className="bullet-check-icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M7 12.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function BookDemo() {
  useDocumentMetadata(ROUTES_METADATA['/book-demo']);

  // state declaration
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;

  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  const tomorrowYyyy = tomorrow.getFullYear();
  const tomorrowMm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const tomorrowDd = String(tomorrow.getDate()).padStart(2, '0');
  const tomorrowStr = `${tomorrowYyyy}-${tomorrowMm}-${tomorrowDd}`;

  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      time: '10:00',
      date: tomorrowStr,
    }
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formStartTracked, setFormStartTracked] = useState<boolean>(false);
  // subscribe to the store
  const dark = useSelector((state: RootState) => state.themeSlice.dark);

  // handling the form
  const submit: SubmitHandler<FormValues> = async (data) => {
    logAnalyticsEvent('form_submit', {
      form_id: 'book_demo_form',
      form_name: 'Book a 45-min briefing',
      form_destination: '/api/book-demo',
    });

    try {
      // Auto detect user timezone
      data.timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';

      // Validate form data
      const errors = validateForm(data);

      // If there are validation errors, show error messages
      if (errors.length > 0) {
        errors.forEach((error) => toast.error(error));
        logAnalyticsEvent('form_error', {
          form_id: 'book_demo_form',
          form_name: 'Book a 45-min briefing',
          error_message: errors.join(', '),
          error_type: 'validation_error',
        });
        return;
      }
      setIsLoading(true);

      const addedon = new Date().toLocaleDateString('en-GB');
      // Convert `data.date` to `dd/mm/yyyy`
      const dateStr = data.date;
      const dateObj = new Date(dateStr);
      const formattedDate = dateObj.toLocaleDateString('en-GB');
      // Create the final data object
      const dataToSend = { ...data, date: formattedDate, addedon };
      // Convert `dd/mm/yyyy` back to a valid Date object for comparison
      const [day, month, year] = formattedDate.split('/');
      const selectedDate = new Date(`${year}-${month}-${day}T${data.time}:00`); // Converts back to YYYY-MM-DD format

      // Validate if the date is today or in the future
      if (selectedDate.getTime() < new Date().getTime()) {
        const errorMsg = "Please select today's date or a future date and Time";
        toast.error(errorMsg);
        logAnalyticsEvent('form_error', {
          form_id: 'book_demo_form',
          form_name: 'Book a 45-min briefing',
          error_message: errorMsg,
          error_type: 'validation_error',
        });
        return;
      }

      console.log(dataToSend);
      const res = await axios.post(`${window.location.origin}/api/book-demo`, dataToSend);

      if (res.status === 200) {
        toast.success(
          'Thank you for booking a demo with us! Our team is excited to connect with you soon. Stay tuned!'
        );
        logAnalyticsEvent('form_success', {
          form_id: 'book_demo_form',
          form_name: 'Book a 45-min briefing',
          form_destination: '/api/book-demo',
        });
        setFormStartTracked(false);
      } else {
        const errorMsg = 'Something went wrong while sending the mail.';
        toast.error(errorMsg);
        logAnalyticsEvent('form_error', {
          form_id: 'book_demo_form',
          form_name: 'Book a 45-min briefing',
          error_message: errorMsg,
          error_type: 'server_error',
        });
      }
      reset();

      console.log(res);
      console.log('email form submitted');
    } catch (error) {
      console.error('Error submitting form:', error);
      const errorMsg = 'An error occurred while submitting the form. Please try again later.';
      toast.error(errorMsg);
      logAnalyticsEvent('form_error', {
        form_id: 'book_demo_form',
        form_name: 'Book a 45-min briefing',
        error_message: error instanceof Error ? error.message : String(error),
        error_type: 'network_error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className={`book-demo-wrapper ${dark ? 'dark' : ''}`}
      style={{ backgroundImage: `url(${ASSETS_URL.HOME_HERO_LIGHT})` }}
    >
      <div className="book-demo-overlay" />
      <Container className="book-demo-container">
        <div className="book-demo-content-grid">
          {/* Left Column: Landing Page Hero Text Card */}
          <div className="book-demo-info-card">
            <h1 className="info-title">
              Your luminaires, <span className="info-title-accent">lit</span> in your
              <br />
              customer&apos;s space.
            </h1>
            <ul className="info-bullets">
              <li className="info-bullet">
                <CheckIcon />
                <span>
                  Win more specs
                </span>
              </li>
              <li className="info-bullet">
                <CheckIcon />
                <span>
                  Approvals in days, not weeks
                </span>
              </li>
              <li className="info-bullet">
                <CheckIcon />
                <span>
                  Cut sample &amp; mockup costs
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column: Form Container */}
          <div className="book-demo-card">
            <div className="book-demo-header">
              <h2>Schedule consultation</h2>
              <p>Request a customized walk-through and pilot session for your product catalog.</p>
            </div>
            <form
              onSubmit={handleSubmit(submit)}
              onFocus={() => {
                if (!formStartTracked) {
                  setFormStartTracked(true);
                  logAnalyticsEvent('form_start', {
                    form_id: 'book_demo_form',
                    form_name: 'Book a 45-min briefing',
                    form_destination: '/api/book-demo',
                  });
                }
              }}
            >
              <div className="demo-form-single">
                <input
                  {...register('name')}
                  placeholder="Name"
                  className="demo-input"
                  required
                />
              </div>
              <div className="demo-form-grid">
                <input
                  type="email"
                  {...register('email')}
                  placeholder="Email"
                  className="demo-input"
                  required
                />
                <input
                  placeholder="Phone No"
                  {...register('phone')}
                  className="demo-input"
                  required
                />
              </div>
              <div className="demo-form-grid">
                <input
                  placeholder="Date"
                  type="date"
                  {...register('date')}
                  className="demo-input"
                  min={todayStr}
                  required
                />
                <input
                  type="time"
                  defaultValue="10:00"
                  {...register('time')}
                  className="demo-input"
                  required
                />
              </div>

              <div className="captcha-container">
                <button
                  type="submit"
                  className={isLoading ? 'submit_button submit_button_onload' : 'submit_button'}
                  disabled={isLoading}
                >
                  Book a 45-min briefing
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}
