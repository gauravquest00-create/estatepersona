export interface AppointmentFormValues {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  preferredContact: 'WhatsApp' | 'Email' | 'Call';
  propertyInterest: string;
  message: string;
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[0-9\s\-()]{8,18}$/;

export function validateAppointmentForm(
  values: AppointmentFormValues
): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!values.email.trim()) {
    errors.email = 'Please provide your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please provide a contact phone or WhatsApp number.';
  } else if (!PHONE_REGEX.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (8–18 digits).';
  }

  if (!values.enquiryType.trim()) {
    errors.enquiryType = 'Please select an enquiry type.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your requirements (at least 10 characters).';
  }

  return errors;
}
