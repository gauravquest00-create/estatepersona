import { getIntegrationsConfig } from '@/lib/config';

export interface SheetEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  preferredContact: string;
  submitAction: 'whatsapp' | 'email' | 'call' | 'submit-only';
  propertyInterest?: string;
  propertySlug?: string;
  propertyLocation?: string;
  propertyPrice?: string;
  sourcePage: 'contact-page' | 'property-detail';
  message: string;
}

export interface SheetSubmissionResult {
  ok: boolean;
  syncedToSheet: boolean;
  submittedAt: string;
}

export async function submitEnquiryToGoogleSheet(
  payload: SheetEnquiryPayload
): Promise<SheetSubmissionResult> {
  const submittedAt = new Date().toISOString();
  const integrations = getIntegrationsConfig();
  const webhookUrl = integrations.googleSheets?.webhookUrl?.trim() || '';

  if (!integrations.googleSheets?.enabled || !webhookUrl) {
    return { ok: true, syncedToSheet: false, submittedAt };
  }

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        sheetName: integrations.googleSheets.sheetName || 'EstatePersona_Enquiries',
        submittedAt,
        ...payload,
      }),
    });

    return { ok: true, syncedToSheet: true, submittedAt };
  } catch {
    return { ok: true, syncedToSheet: false, submittedAt };
  }
}
