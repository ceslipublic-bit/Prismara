/// <reference path="../pb_data/types.d.ts" />

// Sends a short acknowledgement email to whoever submits the contact form
// (contact_requests collection). Best-effort only — never blocks the save.
onRecordAfterCreateSuccess((e) => {
  try {
    const recipient = e.record.get("email");
    const name = e.record.get("name") || "there";

    if (recipient) {
      const message = new MailerMessage({
        from: { name: "Prismara Quest" },
        to: [{ address: recipient }],
        subject: "We received your message — Prismara Quest",
        html:
          "<p>Hi " +
          name +
          ",</p><p>Thank you for reaching out to Prismara Quest. We have received your message and will respond as soon as we can.</p>",
      });
      $app.newMailClient().send(message);
    }
  } catch (err) {
    $app.logger().error("contact confirmation email failed", "err", String(err));
  }

  e.next();
}, "contact_requests");
