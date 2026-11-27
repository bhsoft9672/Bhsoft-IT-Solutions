import nodemailer from 'nodemailer';
import { getSiteSettings, LeadItem } from './storage';

export async function sendLeadNotificationEmail(lead: LeadItem): Promise<{ success: boolean; message: string }> {
  try {
    const settings = getSiteSettings();
    const recipientEmail = settings.notificationEmail || settings.email || 'support@bhsoft.solutions';

    // If SMTP is not enabled or credentials missing, log and return graceful info
    if (!settings.smtp.enabled || !settings.smtp.host || !settings.smtp.user) {
      console.log(`[Lead Email Queued/Logged] Recipient: ${recipientEmail} | Lead from: ${lead.name} (${lead.phone})`);
      return {
        success: false,
        message: 'SMTP is not currently enabled in Admin Settings. Inquiry logged successfully to Admin Dashboard.',
      };
    }

    const transporter = nodemailer.createTransport({
      host: settings.smtp.host,
      port: settings.smtp.port,
      secure: settings.smtp.secure || settings.smtp.port === 465,
      auth: {
        user: settings.smtp.user,
        pass: settings.smtp.pass,
      },
    });

    const formattedTime = new Date(lead.timestamp).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const whatsappReplyUrl = `https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi ${lead.name}, thank you for reaching out to BHSOFT IT SOLUTION regarding ${lead.service}.`)}`;

    const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
        .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06); }
        .header { background: linear-gradient(135deg, #1d4ed8, #4338ca); padding: 28px 24px; text-align: left; color: #ffffff; }
        .header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.5px; }
        .header p { margin: 6px 0 0; font-size: 13px; opacity: 0.9; }
        .content { padding: 24px; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: uppercase; background: #eff6ff; color: #1d4ed8; margin-bottom: 16px; }
        .field { margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; }
        .label { font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: 700; margin-bottom: 4px; }
        .value { font-size: 15px; color: #0f172a; font-weight: 600; }
        .message-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; font-size: 14px; line-height: 1.6; color: #334155; margin-top: 6px; }
        .actions { display: flex; gap: 12px; margin-top: 24px; padding-top: 16px; border-top: 1px solid #e2e8f0; }
        .btn { display: inline-block; padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 700; text-decoration: none; text-align: center; }
        .btn-wa { background: #25d366; color: #0f172a; }
        .btn-mail { background: #2563eb; color: #ffffff; }
        .footer { background: #f8fafc; padding: 16px 24px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>⚡ New Client Inquiry Received</h1>
          <p>BHSOFT IT SOLUTION • Lead Dispatch System</p>
        </div>
        <div class="content">
          <span class="badge">Status: ${lead.status}</span>

          <div class="field">
            <div class="label">Client Name</div>
            <div class="value">${lead.name}</div>
          </div>

          <div class="field">
            <div class="label">Phone / WhatsApp</div>
            <div class="value"><a href="tel:${lead.phone}" style="color: #2563eb; text-decoration: none;">${lead.phone}</a></div>
          </div>

          <div class="field">
            <div class="label">Email Address</div>
            <div class="value"><a href="mailto:${lead.email}" style="color: #2563eb; text-decoration: none;">${lead.email}</a></div>
          </div>

          ${lead.business ? `
          <div class="field">
            <div class="label">Company / Business</div>
            <div class="value">${lead.business}</div>
          </div>` : ''}

          <div class="field">
            <div class="label">Requested Service</div>
            <div class="value">${lead.service}</div>
          </div>

          ${lead.budget && lead.budget !== 'unspecified' ? `
          <div class="field">
            <div class="label">Estimated Budget</div>
            <div class="value">${lead.budget}</div>
          </div>` : ''}

          <div class="field" style="border-bottom: none;">
            <div class="label">Project Requirements / Message</div>
            <div class="message-box">${lead.message.replace(/\n/g, '<br>')}</div>
          </div>

          <div class="field" style="border-bottom: none; font-size: 12px; color: #64748b;">
            Received at: ${formattedTime} IST
          </div>

          <div class="actions">
            <a href="${whatsappReplyUrl}" class="btn btn-wa" target="_blank">Chat on WhatsApp</a>
            <a href="mailto:${lead.email}?subject=${encodeURIComponent(`Re: Your inquiry with BHSOFT IT SOLUTION`)}" class="btn btn-mail">Reply via Email</a>
          </div>
        </div>
        <div class="footer">
          This is an automated notification from your BHSOFT IT SOLUTION website admin backend.
        </div>
      </div>
    </body>
    </html>
    `;

    await transporter.sendMail({
      from: `"BHSOFT Lead Alert" <${settings.smtp.fromEmail || settings.smtp.user}>`,
      to: recipientEmail,
      replyTo: lead.email,
      subject: `🚨 [New Lead] ${lead.name} - ${lead.service} (${lead.phone})`,
      html: htmlContent,
      text: `New Inquiry from ${lead.name}\nPhone: ${lead.phone}\nEmail: ${lead.email}\nService: ${lead.service}\nMessage:\n${lead.message}`,
    });

    console.log(`[Lead Email Sent] Alert successfully delivered to ${recipientEmail}`);
    return { success: true, message: `Notification email sent to ${recipientEmail}` };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error('[Lead Email Error]:', errorMsg);
    return { success: false, message: `Email dispatch failed: ${errorMsg}` };
  }
}

export async function sendTestEmail(toEmail: string): Promise<{ success: boolean; message: string }> {
  try {
    const settings = getSiteSettings();
    if (!settings.smtp.host || !settings.smtp.user) {
      return { success: false, message: 'SMTP Host and User must be configured in settings.' };
    }

    const transporter = nodemailer.createTransport({
      host: settings.smtp.host,
      port: settings.smtp.port,
      secure: settings.smtp.secure || settings.smtp.port === 465,
      auth: {
        user: settings.smtp.user,
        pass: settings.smtp.pass,
      },
    });

    await transporter.verify();

    await transporter.sendMail({
      from: `"BHSOFT IT SOLUTION" <${settings.smtp.fromEmail || settings.smtp.user}>`,
      to: toEmail,
      subject: `✅ SMTP Test Email - BHSOFT Admin Panel`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1e293b;">
          <h2>✅ SMTP Configuration Verified!</h2>
          <p>Congratulations, your email dispatch settings in BHSOFT IT SOLUTION Admin Panel are configured correctly.</p>
          <p>You will now receive instant email alerts whenever a customer submits a contact inquiry or chatbot form.</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;">
          <small style="color: #64748b;">BHSOFT IT SOLUTION • Jaipur, Rajasthan, India</small>
        </div>
      `,
    });

    return { success: true, message: `Test email successfully sent to ${toEmail}` };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return { success: false, message: `SMTP verification failed: ${errorMsg}` };
  }
}
