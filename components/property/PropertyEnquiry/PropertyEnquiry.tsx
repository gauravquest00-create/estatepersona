'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import type { Property } from '@/types/property';
import type { ConsultantProfile } from '@/types/consultant';
import { getSiteConfig } from '@/lib/config';
import { submitEnquiryToGoogleSheet } from '@/lib/enquiries';
import {
  validateAppointmentForm,
  type AppointmentFormErrors,
} from '@/lib/validation';
import {
  buildAppointmentMailtoUrl,
  buildAppointmentWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';
import './PropertyEnquiry.css';

interface PropertyEnquiryProps {
  property: Property;
  consultant: ConsultantProfile;
}

type EnquiryMode = 'WhatsApp' | 'Email' | 'Call';

export default function PropertyEnquiry({
  property,
  consultant,
}: PropertyEnquiryProps) {
  const site = getSiteConfig();
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    `I am interested in ${property.title} (${property.location}) listed at ${property.priceLabel}. Please share floor plans and viewing availability.`
  );
  const [mode, setMode] = useState<EnquiryMode>('WhatsApp');
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    action: 'whatsapp' | 'email' | 'call' | 'submit-only';
    syncedToSheet: boolean;
  } | null>(null);

  useEffect(() => {
    const checkViewport = () => {
      const mobileOrTablet = window.matchMedia('(max-width: 1024px)').matches;
      setIsMobileOrTablet(mobileOrTablet);
      if (!mobileOrTablet) {
        setMode((prev) => (prev === 'Call' ? 'WhatsApp' : prev));
      }
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const availableModes: EnquiryMode[] = isMobileOrTablet
    ? ['WhatsApp', 'Email', 'Call']
    : ['WhatsApp', 'Email'];

  const handleSubmit = async (submitOnly = false) => {
    const payload = {
      name,
      email,
      phone,
      enquiryType: 'Property Detail Enquiry',
      preferredContact: mode,
      propertyInterest: `${property.title} — ${property.location} (${property.priceLabel})`,
      message,
    };

    const validationErrors = validateAppointmentForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const action: 'whatsapp' | 'email' | 'call' | 'submit-only' = submitOnly
      ? 'submit-only'
      : mode === 'WhatsApp'
      ? 'whatsapp'
      : mode === 'Email'
      ? 'email'
      : 'call';

    const result = await submitEnquiryToGoogleSheet({
      ...payload,
      submitAction: action,
      propertySlug: property.slug,
      propertyLocation: property.location,
      propertyPrice: property.priceLabel,
      sourcePage: 'property-detail',
    });

    setIsSubmitting(false);
    setSubmittedInfo({ action, syncedToSheet: result.syncedToSheet });

    if (!submitOnly) {
      if (mode === 'WhatsApp') {
        const waUrl = buildWhatsAppUrl(buildAppointmentWhatsAppMessage(payload));
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } else if (mode === 'Email') {
        const mailUrl = buildAppointmentMailtoUrl(payload);
        window.location.href = mailUrl;
      } else if (mode === 'Call') {
        window.location.href = site.phoneHref;
      }
    }
  };

  return (
    <aside className="ep-prop-enquiry" aria-label="Property Consultation and Enquiry">
      <div className="ep-prop-enquiry__price-box">
        <span className="ep-prop-enquiry__kicker">Indicative Offering</span>
        <p className="ep-prop-enquiry__price">{property.priceLabel}</p>
        <div className="ep-prop-enquiry__meta-chips">
          <span className="ep-prop-enquiry__status">{property.status}</span>
          <span className="ep-prop-enquiry__prop-ref">{property.area}</span>
        </div>
      </div>

      <div className="ep-prop-enquiry__advisor">
        <div className="ep-prop-enquiry__avatar">
          <Image
            src={consultant.portrait}
            alt={consultant.portraitAlt}
            fill
            sizes="64px"
            className="ep-prop-enquiry__avatar-img"
          />
        </div>
        <div>
          <span className="ep-prop-enquiry__role-label">Represented Personally By</span>
          <h3 className="ep-prop-enquiry__name">{consultant.name}</h3>
          <p className="ep-prop-enquiry__designation">{consultant.designation}</p>
        </div>
      </div>

      <div className="ep-prop-enquiry__property-pill">
        <strong>{property.title}</strong>
        <span>{property.location}</span>
      </div>

      {submittedInfo ? (
        <div className="ep-prop-enquiry__success" role="status">
          <div className="ep-prop-enquiry__success-head">
            <CheckCircle2 size={20} aria-hidden="true" />
            <h4>Enquiry Submitted</h4>
          </div>
          <p>
            Thank you. Your enquiry for <strong>{property.title}</strong> has been
            submitted
            {submittedInfo.syncedToSheet ? ' and saved to our enquiry sheet' : ''}.
          </p>
          <button
            type="button"
            className="ep-prop-enquiry__another-btn"
            onClick={() => setSubmittedInfo(null)}
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form
          className="ep-prop-enquiry__form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(false);
          }}
        >
          <div className="ep-prop-enquiry__field">
            <label htmlFor="prop-enq-name">Full Name *</label>
            <input
              id="prop-enq-name"
              type="text"
              placeholder="Your full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
            />
            {errors.name && <span className="ep-prop-enquiry__error">{errors.name}</span>}
          </div>

          <div className="ep-prop-enquiry__field">
            <label htmlFor="prop-enq-phone">Phone / WhatsApp *</label>
            <input
              id="prop-enq-phone"
              type="tel"
              placeholder="+91 98XXX XXXXX"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
            />
            {errors.phone && <span className="ep-prop-enquiry__error">{errors.phone}</span>}
          </div>

          <div className="ep-prop-enquiry__field">
            <label htmlFor="prop-enq-email">Email Address *</label>
            <input
              id="prop-enq-email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
            {errors.email && <span className="ep-prop-enquiry__error">{errors.email}</span>}
          </div>

          <div className="ep-prop-enquiry__field">
            <label htmlFor="prop-enq-msg">Message *</label>
            <textarea
              id="prop-enq-msg"
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
            />
            {errors.message && <span className="ep-prop-enquiry__error">{errors.message}</span>}
          </div>

          <div className="ep-prop-enquiry__mode-group">
            <span className="ep-prop-enquiry__mode-label">Preferred Submit Mode</span>
            <div className="ep-prop-enquiry__modes" role="radiogroup" aria-label="Submit mode">
              {availableModes.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={mode === option}
                  onClick={() => setMode(option)}
                  className={`ep-prop-enquiry__mode-pill ${
                    mode === option ? 'ep-prop-enquiry__mode-pill--active' : ''
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="ep-prop-enquiry__actions">
            <button
              type="submit"
              disabled={isSubmitting}
              className="ep-prop-enquiry__wa-btn"
            >
              {mode === 'WhatsApp' && <MessageCircle size={15} aria-hidden="true" />}
              {mode === 'Email' && <Mail size={15} aria-hidden="true" />}
              {mode === 'Call' && <Phone size={15} aria-hidden="true" />}
              <span>
                {isSubmitting
                  ? 'Submitting...'
                  : mode === 'WhatsApp'
                  ? 'Submit via WhatsApp'
                  : mode === 'Email'
                  ? 'Submit via Email'
                  : 'Submit & Call Now'}
              </span>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => handleSubmit(true)}
              className="ep-prop-enquiry__submit-only-btn"
            >
              <Send size={14} aria-hidden="true" />
              <span>Submit Enquiry Only</span>
            </button>
          </div>
        </form>
      )}

      <div className="ep-prop-enquiry__direct">
        <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Private Enquiry: ${property.title}`)}`} className="ep-prop-enquiry__direct-link">
          <Mail size={14} aria-hidden="true" />
          <span>{site.email}</span>
        </a>
        <Link href="/about" className="ep-prop-enquiry__profile-link">
          <span>View Consultant Profile</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
