import nodemailer from "nodemailer";

interface EnquiryEmailPayload {
  fullName: string;
  mobile: string;
  email: string;
  eventType: string;
  eventDate?: string;
  eventLocation: string;
  serviceRequired: string;
  message?: string;
}

export async function sendEnquiryNotification(payload: EnquiryEmailPayload) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || user;

  if (!host || !user || !pass || !toEmail) {
    console.info(
      "[MEHKAM LUXE] SMTP not configured; skipping email notification for:",
      payload.fullName
    );
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const html = `
    <div style="font-family: Georgia, serif; background: #F5EEE4; color: #29231F; padding: 28px; border: 1px solid #B18B58;">
      <h2 style="color: #553A2D; margin-top: 0;">New Event Fragrance Enquiry — MEHKAM LUXE</h2>
      <p><strong>Name:</strong> ${payload.fullName}</p>
      <p><strong>Mobile:</strong> ${payload.mobile}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Event Type:</strong> ${payload.eventType}</p>
      <p><strong>Service Required:</strong> ${payload.serviceRequired}</p>
      <p><strong>Event Date:</strong> ${payload.eventDate || "Not specified"}</p>
      <p><strong>Event Location:</strong> ${payload.eventLocation}</p>
      <p><strong>Message:</strong></p>
      <p style="background: #E9DCC5; padding: 12px;">${payload.message || "—"}</p>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"MEHKAM LUXE Enquiries" <${user}>`,
      to: toEmail,
      replyTo: payload.email,
      subject: `New Enquiry: ${payload.fullName} — ${payload.eventType}`,
      html,
    });
    return true;
  } catch (err) {
    console.error("Failed to send enquiry email:", err);
    return false;
  }
}
