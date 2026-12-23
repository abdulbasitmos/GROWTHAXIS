function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMultilineHtml(value) {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

function cleanText(value, maxLen = 2000) {
  return String(value ?? '').trim().slice(0, maxLen);
}

/**
 * Selects a brand accent palette dynamically based on the requested package or service focus.
 */
function getThemePalette(type, { packageTitle = '', services = '' }) {
  const combined = `${packageTitle} ${services}`.toLowerCase();

  if (
    type === 'booking'
      ? combined.includes('website') || combined.includes('web & mobile app')
      : combined.includes('web & app') &&
        !combined.includes('business growth') &&
        !combined.includes('social media')
  ) {
    return {
      key: 'web',
      accent: '#9B94FF',
      secondary: '#64F0E8',
      pillBg: '#1C1D4A',
      pillBorder: '#5752B8',
      softCardBg: '#091B3A',
      softBorder: '#2C3D7A',
    };
  }

  if (
    combined.includes('growth') ||
    (services && services.split(',').length >= 2)
  ) {
    return {
      key: 'growth',
      accent: '#F8D477',
      secondary: '#4EECE0',
      pillBg: '#2F2513',
      pillBorder: '#8D6B32',
      softCardBg: '#042736',
      softBorder: '#2C5963',
    };
  }

  return {
    key: 'social',
    accent: '#56ECE3',
    secondary: '#16C47C',
    pillBg: '#07454B',
    pillBorder: '#1E858C',
    softCardBg: '#042636',
    softBorder: '#1A5A6B',
  };
}

function normalizeWhatsAppPhone(rawPhone) {
  const digits = String(rawPhone ?? '').replace(/\D/g, '');
  if (!digits) return '2348155741248';
  // Convert Nigerian local 080/081/070/090 (11 digits) to international 234...
  if (digits.length === 11 && digits.startsWith('0')) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

function buildMailtoHref(email, subject, bodyText) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
}

function buildWhatsAppFollowUpHref(phone, messageText) {
  const target = normalizeWhatsAppPhone(phone);
  return `https://wa.me/${target}?text=${encodeURIComponent(messageText)}`;
}

/**
 * Renders the GROWTHAXIS logo lockup with an image emblem (`https://...` or `cid:growthaxis-logo.png`),
 * falling back to an email-safe monogram tile only if no image source is provided.
 */
function renderBrandLockup(logoSrc) {
  const emblemCell = logoSrc
    ? `<td valign="middle" style="padding-right:13px;"><img src="${escapeHtml(logoSrc)}" width="48" height="48" alt="GROWTHAXIS Logo" style="display:block;width:48px;height:48px;border-radius:12px;background-color:#F2FAFC;" /></td>`
    : `<td valign="middle" style="padding-right:13px;"><table role="presentation" cellpadding="0" cellspacing="0" width="48" height="48" style="width:48px;height:48px;background-color:#F2FAFC;border:2px solid #4AE6D8;border-radius:12px;"><tr><td align="center" valign="middle" style="font-family:Arial,Helvetica,sans-serif;font-weight:900;font-size:20px;line-height:1;letter-spacing:-1px;color:#091E31;">G<span style="color:#2B6163;font-size:15px;vertical-align:top;">&#8599;</span></td></tr></table></td>`;

  return `<table role="presentation" cellpadding="0" cellspacing="0"><tr>${emblemCell}<td valign="middle"><div style="font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:800;letter-spacing:1.3px;color:#FFFFFF;line-height:1.15;">GROWTHAXIS</div><div style="margin-top:3px;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:600;letter-spacing:0.6px;color:#36FAE6;">Plan &bull; Create &bull; Grow</div></td></tr></table>`;
}

/**
 * Renders equal-height KPI summary cards on desktop via sibling table cells + spacer columns,
 * stacking cleanly to full-width blocks on mobile screens.
 */
function renderSummaryCards(cards, palette) {
  const parts = [];
  const pct = Math.floor((100 - (cards.length - 1) * 2) / cards.length);

  cards.forEach((card, index) => {
    if (index > 0) {
      parts.push(
        `<td width="10" class="ga-kpi-spacer" style="width:10px;font-size:1px;line-height:1px;">&nbsp;</td>`
      );
    }

    const subHtml = card.sub
      ? `<div style="margin-top:4px;font-size:11.5px;line-height:1.35;color:#9FC5D1;">${escapeHtml(card.sub)}</div>`
      : '';

    parts.push(
      `<td width="${pct}%" valign="top" class="ga-kpi-cell" style="width:${pct}%;background-color:${palette.softCardBg};border:1px solid ${palette.softBorder};border-radius:11px;padding:13px 14px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ABAC8;">${escapeHtml(card.label)}</div><div style="margin-top:6px;font-size:14.5px;font-weight:700;line-height:1.35;color:${card.highlight ? palette.accent : '#FFFFFF'};">${escapeHtml(card.value)}</div>${subHtml}</td>`
    );
  });

  return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="width:100%;border-collapse:separate;"><tbody class="ga-stack-tbody"><tr class="ga-stack-tr">${parts.join('')}</tr></tbody></table>`;
}

function renderBadgesSection(heading, items, palette) {
  if (!items || items.length === 0) return '';
  const badges = items
    .map(
      (item) =>
        `<span style="display:inline-block;margin:0 6px 6px 0;padding:5px 12px;border-radius:999px;background-color:${palette.pillBg};border:1px solid ${palette.pillBorder};color:#E8FAFC;font-size:12px;font-weight:600;line-height:1.3;">${escapeHtml(item)}</span>`
    )
    .join('');

  return `<div style="margin-top:18px;"><div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#7ABAC8;margin-bottom:8px;">${escapeHtml(heading)}</div><div>${badges}</div></div>`;
}

function renderDetailRows(rows) {
  const trs = rows
    .map((row, idx) => {
      const borderBottom =
        idx === rows.length - 1 ? 'none' : '1px solid #12384A';
      const valueHtml = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color:#56ECE3;text-decoration:none;font-weight:600;">${formatMultilineHtml(row.value)}</a>`
        : formatMultilineHtml(row.value);

      return `<tr><td width="34%" valign="top" class="ga-detail-label" style="width:34%;padding:11px 14px;border-bottom:${borderBottom};color:#82BECB;font-size:12.5px;font-weight:600;line-height:1.45;">${escapeHtml(row.label)}</td><td valign="top" class="ga-detail-value" style="padding:11px 14px;border-bottom:${borderBottom};color:#EEF8FA;font-size:13.5px;line-height:1.45;word-break:break-word;overflow-wrap:anywhere;">${valueHtml}</td></tr>`;
    })
    .join('');

  return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:16px;border-collapse:separate;background-color:#021825;border:1px solid #133B4E;border-radius:12px;overflow:hidden;"><tbody class="ga-stack-tbody">${trs}</tbody></table>`;
}

function renderBrandedEmailShell({
  preheader,
  logoSrc,
  palette,
  statusBadge,
  timestampLabel,
  headline,
  subtitle,
  summaryCards,
  tagsSectionTitle,
  tagsList,
  detailRows,
  notesHeading,
  notesText,
  nextStepText,
  replyHref,
  replyLabel,
  whatsappHref,
  whatsappLabel,
}) {
  const notesBlock = notesText
    ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:16px;background-color:#031E2D;border:1px solid #164457;border-left:4px solid ${palette.accent};border-radius:10px;"><tr><td style="padding:14px 16px;"><div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${palette.accent};margin-bottom:6px;">${escapeHtml(notesHeading)}</div><div style="font-size:14px;line-height:1.6;color:#E6F4F8;">${formatMultilineHtml(notesText)}</div></td></tr></table>`
    : '';

  const nextStepBlock = nextStepText
    ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:16px;background-color:${palette.softCardBg};border:1px solid ${palette.softBorder};border-radius:10px;"><tr><td style="padding:14px 16px;"><div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4EECE0;margin-bottom:4px;">Recommended Next Action</div><div style="font-size:13.5px;line-height:1.5;color:#CBE3EB;">${escapeHtml(nextStepText)}</div></td></tr></table>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>${escapeHtml(headline)}</title>
    <style>
      @media only screen and (max-width: 600px) {
        .ga-outer-pad { padding: 12px 8px !important; }
        .ga-main-card { width: 100% !important; max-width: 100% !important; }
        .ga-header-pad { padding: 18px 16px !important; }
        .ga-hero-pad { padding: 18px 16px 6px !important; }
        .ga-body-pad { padding: 12px 16px 22px !important; }
        .ga-footer-pad { padding: 14px 16px !important; }
        .ga-stack-tbody, .ga-stack-tr { display: block !important; width: 100% !important; }
        .ga-header-cell { display: block !important; width: 100% !important; text-align: left !important; }
        .ga-header-badge { padding-top: 12px !important; }
        .ga-kpi-spacer { display: none !important; }
        .ga-kpi-cell { display: block !important; width: 100% !important; box-sizing: border-box !important; margin-bottom: 10px !important; }
        .ga-detail-label, .ga-detail-value { display: block !important; width: 100% !important; box-sizing: border-box !important; }
        .ga-detail-label { padding-bottom: 2px !important; border-bottom: none !important; }
        .ga-detail-value { padding-top: 0 !important; }
        .ga-cta-table { width: 100% !important; }
        .ga-cta-cell { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }
        .ga-cta-btn { display: block !important; text-align: center !important; }
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#01121B;font-family:Arial,Helvetica,sans-serif;color:#FFFFFF;-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>

    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" class="ga-outer-pad" style="background-color:#01121B;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" width="640" class="ga-main-card" style="width:100%;max-width:640px;background-color:#021C29;border:1px solid #1C4E5F;border-radius:18px;overflow:hidden;">
            <!-- Dynamic Accent Top Bar -->
            <tr>
              <td height="4" style="height:4px;line-height:4px;font-size:1px;background-color:${palette.accent};">&nbsp;</td>
            </tr>

            <!-- Header with Brand Logo & Status Pill -->
            <tr>
              <td class="ga-header-pad" style="padding:22px 26px;background-color:#042536;border-bottom:1px solid #174657;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                  <tbody class="ga-stack-tbody">
                    <tr class="ga-stack-tr">
                      <td align="left" valign="middle" class="ga-header-cell">${renderBrandLockup(logoSrc)}</td>
                      <td align="right" valign="middle" class="ga-header-cell ga-header-badge">
                        <span style="display:inline-block;padding:6px 13px;border-radius:999px;background-color:${palette.pillBg};border:1px solid ${palette.pillBorder};color:${palette.accent};font-size:11px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;white-space:nowrap;">${escapeHtml(statusBadge)}</span>
                        <div style="margin-top:5px;font-size:11px;color:#8AB3C0;">${escapeHtml(timestampLabel)}</div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>

            <!-- Headline Block -->
            <tr>
              <td class="ga-hero-pad" style="padding:24px 26px 8px;">
                <h1 style="margin:0;font-size:23px;font-weight:800;line-height:1.28;color:#FFFFFF;letter-spacing:-0.3px;">${escapeHtml(headline)}</h1>
                <p style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#BDD8E1;">${escapeHtml(subtitle)}</p>
              </td>
            </tr>

            <!-- Main Content Card Grid & Tables -->
            <tr>
              <td class="ga-body-pad" style="padding:14px 26px 26px;">
                ${renderSummaryCards(summaryCards, palette)}
                ${renderBadgesSection(tagsSectionTitle, tagsList, palette)}
                ${renderDetailRows(detailRows)}
                ${notesBlock}
                ${nextStepBlock}

                <!-- Action Buttons -->
                <table role="presentation" cellpadding="0" cellspacing="0" class="ga-cta-table" style="margin-top:22px;">
                  <tbody class="ga-stack-tbody">
                    <tr class="ga-stack-tr">
                      <td class="ga-cta-cell" style="padding-right:10px;">
                        <a href="${escapeHtml(replyHref)}" class="ga-cta-btn" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#16C47C;color:#FFFFFF;font-size:13.5px;font-weight:700;text-decoration:none;letter-spacing:0.2px;">${escapeHtml(replyLabel)}</a>
                      </td>
                      <td class="ga-cta-cell">
                        <a href="${escapeHtml(whatsappHref)}" class="ga-cta-btn" style="display:inline-block;padding:11px 20px;border-radius:999px;background-color:#05293A;border:1.5px solid #4AE6D8;color:#7FF7F0;font-size:13.5px;font-weight:700;text-decoration:none;letter-spacing:0.2px;">${escapeHtml(whatsappLabel)}</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td class="ga-footer-pad" style="padding:16px 26px;background-color:#01141E;border-top:1px solid #123648;">
                <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                  <tbody class="ga-stack-tbody">
                    <tr class="ga-stack-tr">
                      <td align="left" class="ga-header-cell" style="font-size:11.5px;color:#7BA5B3;line-height:1.45;">
                        <strong style="color:#E0F3F8;">GROWTHAXIS</strong> &bull; WhatsApp: +234 815 574 1248
                      </td>
                      <td align="right" class="ga-header-cell ga-header-badge" style="font-size:11.5px;font-weight:700;color:#4EECE0;white-space:nowrap;">
                        Plan &bull; Create &bull; Grow
                      </td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function getBookingNextStep(formatLabel, date, time, timezone, phone, ref) {
  const lower = formatLabel.toLowerCase();
  if (lower.includes('whatsapp voice') || lower.includes('call')) {
    return `Place a WhatsApp Voice/Video Call to ${phone} on ${date} at ${time} (${timezone}) for booking reference ${ref}.`;
  }
  if (lower.includes('guided chat') || lower.includes('chat')) {
    return `Start a guided WhatsApp scope review with ${phone} referencing ${ref} ahead of ${date}.`;
  }
  return `Send a Google Meet / calendar invitation to the client for ${date} at ${time} (${timezone}) with reference ${ref}.`;
}

/**
 * Generates dynamic subject, HTML body, plain text body, and Brevo tags for a submission.
 */
export function buildBrandedEmailContent(type, payload, { logoSrc = null, emailRegex }) {
  const timestampLabel = `${new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })} UTC`;

  if (type === 'booking') {
    const ref = cleanText(payload.bookingRef || 'GA-BOOK', 40);
    const packageTitle = cleanText(payload.packageTitle, 200);
    const packageSummary = cleanText(payload.packageSummary, 200);
    const addonsList = Array.isArray(payload.addons)
      ? payload.addons.map((item) => cleanText(item, 120)).filter(Boolean)
      : [];
    const preferredDate = cleanText(payload.preferredDate, 80) || 'To be confirmed';
    const preferredTime = cleanText(payload.preferredTime, 40) || 'Flexible';
    const timezone = cleanText(payload.timezone, 80) || 'Local Time';
    const meetingFormat = cleanText(payload.meetingFormat, 120) || 'Consultation';
    const name = cleanText(payload.name, 160);
    const email = cleanText(payload.email, 200);
    const phone = cleanText(payload.phone, 80);
    const company = cleanText(payload.company, 240) || 'Not provided';
    const notes = cleanText(payload.notes, 3000);

    if (!packageTitle || !name || !emailRegex.test(email) || !phone) {
      return { error: 'Missing required booking fields.' };
    }

    const palette = getThemePalette('booking', { packageTitle });
    const subject = `New GrowthAxis Booking (${ref}) — ${packageTitle}`;
    const preheader = `${packageTitle} requested by ${name} for ${preferredDate} at ${preferredTime}.`;

    const summaryCards = [
      {
        label: 'Selected Package',
        value: packageTitle,
        sub: packageSummary || 'Tailored scope',
        highlight: true,
      },
      {
        label: 'Preferred Slot',
        value: preferredDate,
        sub: `${preferredTime} (${timezone})`,
      },
      {
        label: 'Session Format',
        value: meetingFormat,
        sub: `Ref: ${ref}`,
      },
    ];

    const detailRows = [
      { label: 'Booking Reference', value: ref },
      { label: 'Client Name', value: name },
      {
        label: 'Work Email',
        value: email,
        href: buildMailtoHref(
          email,
          `Re: Your GrowthAxis Booking (${ref}) — ${packageTitle}`,
          `Hi ${name},\n\nThank you for booking ${packageTitle} with GrowthAxis (Ref: ${ref}). We are confirming your session for ${preferredDate} at ${preferredTime} (${timezone}).\n\nBest regards,\nGrowthAxis Team`
        ),
      },
      {
        label: 'Phone / WhatsApp',
        value: phone,
        href: buildWhatsAppFollowUpHref(
          phone,
          `Hi ${name}! Thanks for booking ${packageTitle} with GrowthAxis (Ref: ${ref}). Reaching out regarding your ${preferredDate} (${preferredTime}) session.`
        ),
      },
      { label: 'Company / Website', value: company },
      { label: 'Package Focus', value: packageSummary || 'Custom tailored scope' },
    ];

    const replyHref = buildMailtoHref(
      email,
      `Re: Your GrowthAxis Booking (${ref}) — ${packageTitle}`,
      `Hi ${name},\n\nThank you for booking ${packageTitle} (${ref}) with GrowthAxis.\n\nWe look forward to speaking with you on ${preferredDate} at ${preferredTime} (${timezone}) via ${meetingFormat}.\n\nBest regards,\nGrowthAxis Team`
    );

    const whatsappHref = buildWhatsAppFollowUpHref(
      phone,
      `Hi ${name}! This is the GrowthAxis team following up on your ${packageTitle} booking (Ref: ${ref}) scheduled for ${preferredDate} at ${preferredTime}.`
    );

    const htmlContent = renderBrandedEmailShell({
      preheader,
      logoSrc,
      palette,
      statusBadge: `Booking • ${ref}`,
      timestampLabel,
      headline: `Consultation Request: ${packageTitle}`,
      subtitle: `${name} requested a consultation session via Book Us.`,
      summaryCards,
      tagsSectionTitle:
        addonsList.length > 0 ? 'Added Focus Areas' : 'Scope Mode',
      tagsList: addonsList.length > 0 ? addonsList : ['Core Package Scope'],
      detailRows,
      notesHeading: 'Client Goals & Notes',
      notesText: notes,
      nextStepText: getBookingNextStep(
        meetingFormat,
        preferredDate,
        preferredTime,
        timezone,
        phone,
        ref
      ),
      replyHref,
      replyLabel: `Reply to ${name.split(' ')[0]}`,
      whatsappHref,
      whatsappLabel: 'Message on WhatsApp',
    });

    const textContent = [
      `GROWTHAXIS — Plan • Create • Grow`,
      `PACKAGE BOOKING REQUEST (${ref})`,
      `----------------------------------------`,
      `Package: ${packageTitle}`,
      `Package Focus: ${packageSummary || 'Tailored scope'}`,
      `Add-Ons: ${addonsList.length > 0 ? addonsList.join(', ') : 'Core package scope'}`,
      `Schedule: ${preferredDate} at ${preferredTime} (${timezone})`,
      `Session Format: ${meetingFormat}`,
      `Client Name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone}`,
      `Company / Website: ${company}`,
      notes ? `Project Notes:\n${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return {
      subject,
      htmlContent,
      textContent,
      replyTo: { name, email },
      tags: ['growthaxis', 'booking', palette.key],
    };
  }

  if (type === 'contact') {
    const name = cleanText(payload.name, 160);
    const email = cleanText(payload.email, 200);
    const company = cleanText(payload.company, 240) || 'Not provided';
    const services = cleanText(payload.services, 400) || 'General Inquiry';
    const goal = cleanText(payload.goal, 4000);

    if (!name || !emailRegex.test(email) || !goal) {
      return { error: 'Missing required inquiry fields.' };
    }

    const serviceTags = services
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const palette = getThemePalette('contact', { services });
    const subject = `New GrowthAxis Contact Inquiry — ${name}`;
    const preheader = `${name} (${services}) sent a new inquiry on GrowthAxis.`;

    const summaryCards = [
      {
        label: 'Prospective Client',
        value: name,
        sub: email,
        highlight: true,
      },
      {
        label: 'Company / Website',
        value: company,
        sub: 'Submitted via Contact Us',
      },
      {
        label: 'Primary Focus',
        value: `${serviceTags.length || 1} Service Area${serviceTags.length > 1 ? 's' : ''}`,
        sub: serviceTags[0] || services,
      },
    ];

    const detailRows = [
      { label: 'Client Name', value: name },
      {
        label: 'Work Email',
        value: email,
        href: buildMailtoHref(
          email,
          `Re: Your GrowthAxis Project Inquiry`,
          `Hi ${name},\n\nThank you for reaching out to GrowthAxis regarding ${services}. We would love to schedule a brief conversation to discuss your goals.\n\nBest regards,\nGrowthAxis Team`
        ),
      },
      { label: 'Company / Website', value: company },
      { label: 'Services Requested', value: services },
    ];

    const replyHref = buildMailtoHref(
      email,
      `Re: Your GrowthAxis Project Inquiry`,
      `Hi ${name},\n\nThank you for contacting GrowthAxis regarding ${services}.\n\nWe reviewed your notes and would be glad to walk through next steps together.\n\nBest regards,\nGrowthAxis Team`
    );

    const whatsappHref = buildWhatsAppFollowUpHref(
      '2348155741248',
      `GrowthAxis lead follow-up for ${name} (${email}) regarding ${services}.`
    );

    const htmlContent = renderBrandedEmailShell({
      preheader,
      logoSrc,
      palette,
      statusBadge: 'New Inquiry',
      timestampLabel,
      headline: `New Project Inquiry from ${name}`,
      subtitle: `A prospective client submitted project details through Contact Us.`,
      summaryCards,
      tagsSectionTitle: 'Services of Interest',
      tagsList: serviceTags.length > 0 ? serviceTags : [services],
      detailRows,
      notesHeading: 'Project Goals & Message',
      notesText: goal,
      nextStepText: `Review ${name}'s goals across ${services} and reply directly via email or invite them to book a slot.`,
      replyHref,
      replyLabel: `Reply to ${name.split(' ')[0]}`,
      whatsappHref,
      whatsappLabel: 'Open GrowthAxis WhatsApp',
    });

    const textContent = [
      `GROWTHAXIS — Plan • Create • Grow`,
      `NEW CONTACT INQUIRY`,
      `----------------------------------------`,
      `Client Name: ${name}`,
      `Email: ${email}`,
      `Company / Website: ${company}`,
      `Services of Interest: ${services}`,
      `Project Goals:\n${goal}`,
    ].join('\n');

    return {
      subject,
      htmlContent,
      textContent,
      replyTo: { name, email },
      tags: ['growthaxis', 'contact', palette.key],
    };
  }

  return { error: 'Unsupported submission type.' };
}
