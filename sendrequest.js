const sgMail = require('@sendgrid/mail');
const key = process.env.SENDGRID_API_KEY;

if (key) sgMail.setApiKey(key);

module.exports = async function sendNotification(request) {
  // request: {id, requester_name, department, category, description}
  const msg = {
    to: process.env.NOTIFY_EMAIL || 'it-team@example.com',
    from: process.env.FROM_EMAIL || 'no-reply@example.com',
    subject: `New IT Request #${request.id} - ${request.category}`,
    text: `New request from ${request.requester_name} (${request.department}):\n\n${request.description}`,
  };

  if (key) {
    try {
      await sgMail.send(msg);
      console.log('Notification sent via SendGrid');
    } catch (e) {
      console.error('SendGrid error', e?.response?.body || e.message);
    }
  } else {
    // Mock: print to console
    console.log('Mock notification:', msg);
  }
};
