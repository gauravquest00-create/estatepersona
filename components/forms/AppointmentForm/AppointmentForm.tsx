'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { submitEnquiryToGoogleSheet } from '@/lib/enquiries';
import {
  buildAppointmentMailtoUrl,
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';
import {
  validateAppointmentForm,
  type AppointmentFormErrors,
  type AppointmentFormValues,
} from '@/lib/validation';
import './AppointmentForm.css';

interface AppointmentFormProps {
  initialProperty?: string;
}

const ENQUIRY_TYPES = [
  'Buyer Consultation — Acquiring a Residence',
  'Seller Enquiry — Discreet Property Divestment',
  'Property Owner Listing Mandate',
  'Private Valuation & Market Advisory',
  'NRI / Relocation Real Estate Counsel',
];

const CONTACT_METHODS: Array<'WhatsApp' | 'Email'> = ['WhatsApp', 'Email'];

export default function AppointmentForm({ initialProperty = '' }: AppointmentFormProps) {
  const [values, setValues] = useState<AppointmentFormValues>({
    name: '',
    email: '',
    phone: '',
    enquiryType: ENQUIRY_TYPES[0],
    preferredContact: 'WhatsApp',
    propertyInterest: initialProperty,
    message: '',
  });

  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [handoffState, setHandoffState] = useState<{
    channel: 'whatsapp' | 'email' | 'submit-only';
    url?: string;
    syncedToSheet: boolean;
  } | null>(null);

  const handleField = <K extends keyof AppointmentFormValues>(
    field: K,
    value: AppointmentFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (handoffState) {
      setHandoffState(null);
    }
  };

  const handleSubmit = async (submitOnly = false) => {
    const validationErrors = validateAppointmentForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setHandoffState(null);
      return;
    }

    setIsSubmitting(true);

    const channel: 'whatsapp' | 'email' | 'submit-only' = submitOnly
      ? 'submit-only'
      : values.preferredContact === 'Email'
      ? 'email'
      : 'whatsapp';

    const result = await submitEnquiryToGoogleSheet({
      ...values,
      submitAction: channel,
      sourcePage: 'contact-page',
    });

    setIsSubmitting(false);

    if (channel === 'whatsapp') {
      const url = buildWhatsAppUrl(buildAppointmentWhatsAppMessage(values));
      setHandoffState({ channel, url, syncedToSheet: result.syncedToSheet });
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (channel === 'email') {
      const url = buildAppointmentMailtoUrl(values);
      setHandoffState({ channel, url, syncedToSheet: result.syncedToSheet });
      window.location.href = url;
    } else {
      setHandoffState({ channel: 'submit-only', syncedToSheet: result.syncedToSheet });
    }
  };

  return (
    <form
      id="appointment"
      className="ep-appt-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit(false);
      }}
    >
      <div className="ep-appt-form__header">
        <span className="editorial-label">Appointment Request</span>
        <h2 className="ep-appt-form__title">Request a Private Consultation</h2>
        <p className="ep-appt-form__note">
          Choose WhatsApp or Email to submit your brief directly—every enquiry is logged
          securely to our private consultation sheet.
        </p>
      </div>

      <div className="ep-appt-form__grid">
        <div className="ep-appt-form__field">
          <label htmlFor="appt-name">Full Name *</label>
          <input
            id="appt-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => handleField('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'appt-name-error' : undefined}
          />
          {errors.name && (
            <span id="appt-name-error" className="ep-appt-form__error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="ep-appt-form__field">
          <label htmlFor="appt-phone">Phone / WhatsApp Number *</label>
          <input
            id="appt-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={values.phone}
            onChange={(e) => handleField('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'appt-phone-error' : undefined}
          />
          {errors.phone && (
            <span id="appt-phone-error" className="ep-appt-form__error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="ep-appt-form__field">
          <label htmlFor="appt-email">Email Address *</label>
          <input
            id="appt-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => handleField('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'appt-email-error' : undefined}
          />
          {errors.email && (
            <span id="appt-email-error" className="ep-appt-form__error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="ep-appt-form__field">
          <label htmlFor="appt-type">Enquiry Type *</label>
          <select
            id="appt-type"
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) => handleField('enquiryType', e.target.value)}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="ep-appt-form__field ep-appt-form__field--full">
          <label htmlFor="appt-property">Property or Micro-Market of Interest (Optional)</label>
          <input
            id="appt-property"
            name="propertyInterest"
            type="text"
            placeholder="e.g. The Aurelia Travertine Penthouse, Golf Course Road, or Assagao"
            value={values.propertyInterest}
            onChange={(e) => handleField('propertyInterest', e.target.value)}
          />
        </div>

        <fieldset className="ep-appt-form__field ep-appt-form__field--full ep-appt-form__fieldset">
          <legend>Preferred Contact Method</legend>
          <div className="ep-appt-form__radios">
            {CONTACT_METHODS.map((method) => (
              <label
                key={method}
                className={`ep-appt-form__radio ${
                  values.preferredContact === method ? 'ep-appt-form__radio--active' : ''
                }`}
              >
                <input
                  type="radio"
                  name="preferredContact"
                  value={method}
                  checked={values.preferredContact === method}
                  onChange={() => handleField('preferredContact', method)}
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="ep-appt-form__field ep-appt-form__field--full">
          <label htmlFor="appt-message">Your Requirements or Message *</label>
          <textarea
            id="appt-message"
            name="message"
            rows={5}
            placeholder="Share your preferred timeline, configuration, or whether you are looking to acquire or sell..."
            value={values.message}
            onChange={(e) => handleField('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'appt-message-error' : undefined}
          />
          {errors.message && (
            <span id="appt-message-error" className="ep-appt-form__error" role="alert">
              {errors.message}
            </span>
          )}
        </div>
      </div>

      <div className="ep-appt-form__actions">
        <button
          type="submit"
          disabled={isSubmitting}
          className="ep-appt-form__submit ep-appt-form__submit--primary"
        >
          {values.preferredContact === 'Email' ? (
            <Mail size={16} aria-hidden="true" />
          ) : (
            <MessageCircle size={16} aria-hidden="true" />
          )}
          <span>
            {isSubmitting
              ? 'Submitting...'
              : values.preferredContact === 'Email'
              ? 'Submit via Email'
              : 'Submit via WhatsApp'}
          </span>
        </button>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => handleSubmit(true)}
          className="ep-appt-form__submit ep-appt-form__submit--outline"
        >
          <Send size={15} aria-hidden="true" />
          <span>Submit Enquiry Only</span>
        </button>
      </div>

      {handoffState && (
        <div className="ep-appt-form__handoff" role="status">
          <p>
            <CheckCircle2
              size={16}
              style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '0.4rem' }}
              aria-hidden="true"
            />
            <strong>Enquiry Submitted.</strong>{' '}
            {handoffState.channel === 'submit-only' ? (
              <>
                Your consultation request has been recorded
                {handoffState.syncedToSheet ? ' in our Google Sheet' : ''}.
              </>
            ) : (
              <>
                Your enquiry has been prepared for{' '}
                <strong>{handoffState.channel === 'whatsapp' ? 'WhatsApp' : 'Email'}</strong>
                {handoffState.syncedToSheet ? ' and saved to our Google Sheet' : ''}. If it did not
                open automatically,{' '}
                <a
                  href={handoffState.url}
                  target={handoffState.channel === 'whatsapp' ? '_blank' : undefined}
                  rel={handoffState.channel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                >
                  click here to launch directly
                </a>
                .
              </>
            )}
          </p>
        </div>
      )}
    </form>
  );
}
