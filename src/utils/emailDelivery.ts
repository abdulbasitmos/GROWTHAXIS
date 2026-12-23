export type EmailDeliveryStatus = 'sent' | 'not-configured' | 'error';

export interface EmailDeliveryResult {
  ok: boolean;
  status: EmailDeliveryStatus;
  messageId?: string | null;
}

export interface ContactInquiryPayload {
  name: string;
  email: string;
  company?: string;
  services: string;
  goal: string;
  honeypot?: string;
}

export interface BookingRequestPayload {
  bookingRef: string;
  packageTitle: string;
  packageSummary: string;
  addons: string[];
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  meetingFormat: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  notes?: string;
  honeypot?: string;
}

const REQUEST_TIMEOUT_MS = 12000;

function getEmailApiEndpoint(): string {
  const configured = import.meta.env.VITE_EMAIL_API_URL?.trim();
  return configured || '/api/send-email';
}

async function postToEmailApi(
  payload: Record<string, unknown>
): Promise<EmailDeliveryResult> {
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim().length > 0) {
    return { ok: true, status: 'sent' };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(getEmailApiEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      status?: EmailDeliveryStatus;
      messageId?: string | null;
    } | null;

    if (response.ok && data?.ok && data?.status === 'sent') {
      return { ok: true, status: 'sent', messageId: data.messageId ?? null };
    }

    if (data?.status === 'not-configured') {
      return { ok: false, status: 'not-configured' };
    }

    return { ok: false, status: 'error' };
  } catch {
    return { ok: false, status: 'error' };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function sendContactInquiryEmail(
  payload: ContactInquiryPayload
): Promise<EmailDeliveryResult> {
  return postToEmailApi({
    type: 'contact',
    name: payload.name,
    email: payload.email,
    company: payload.company,
    services: payload.services,
    goal: payload.goal,
    honeypot: payload.honeypot,
  });
}

export async function sendBookingRequestEmail(
  payload: BookingRequestPayload
): Promise<EmailDeliveryResult> {
  return postToEmailApi({
    type: 'booking',
    bookingRef: payload.bookingRef,
    packageTitle: payload.packageTitle,
    packageSummary: payload.packageSummary,
    addons: payload.addons,
    preferredDate: payload.preferredDate,
    preferredTime: payload.preferredTime,
    timezone: payload.timezone,
    meetingFormat: payload.meetingFormat,
    name: payload.name,
    email: payload.email,
    phone: payload.phone,
    company: payload.company,
    notes: payload.notes,
    honeypot: payload.honeypot,
  });
}
