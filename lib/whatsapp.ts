import { getSiteConfig } from '@/lib/config';
import type { Property } from '@/types/property';

export interface AppointmentPayload {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  preferredContact: string;
  propertyInterest?: string;
  message: string;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const site = getSiteConfig();
  const cleanNumber = site.whatsappNumber.replace(/[^0-9]/g, '');
  const message = customMessage || site.whatsappDefaultMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPropertyWhatsAppMessage(property: Property): string {
  const site = getSiteConfig();
  return [
    `Hello, I am enquiring via ${site.brandName} regarding:`,
    `Property: ${property.title}`,
    `Location: ${property.location}`,
    `Indicative Price: ${property.priceLabel}`,
    `Reference: ${property.slug}`,
    '',
    'I would like to request further details and discuss a private viewing.',
  ].join('\n');
}

export function buildPropertyWhatsAppUrl(property: Property): string {
  return buildWhatsAppUrl(buildPropertyWhatsAppMessage(property));
}

export function buildAppointmentWhatsAppMessage(payload: AppointmentPayload): string {
  const site = getSiteConfig();
  const lines = [
    `Hello, I would like to request a consultation via ${site.brandName}.`,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Enquiry Type: ${payload.enquiryType}`,
    `Preferred Contact Method: ${payload.preferredContact}`,
  ];
  if (payload.propertyInterest) {
    lines.push(`Property / Area of Interest: ${payload.propertyInterest}`);
  }
  lines.push(`Message: ${payload.message}`);
  return lines.join('\n');
}

export function buildAppointmentMailtoUrl(payload: AppointmentPayload): string {
  const site = getSiteConfig();
  const subject = `[${site.brandName}] ${payload.enquiryType} — ${payload.name}`;
  const body = buildAppointmentWhatsAppMessage(payload);
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
