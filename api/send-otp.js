const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  const transporterConfig = {
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  };

  // If using Gmail, it's often more reliable to use the 'service' setting
  if (process.env.SMTP_HOST.includes('gmail.com')) {
    transporterConfig.service = 'gmail';
  } else {
    transporterConfig.host = process.env.SMTP_HOST;
    transporterConfig.port = process.env.SMTP_PORT;
    transporterConfig.secure = process.env.SMTP_PORT === '465'; // True for 465, false for other ports
  }

  const transporter = nodemailer.createTransport(transporterConfig);

  const message = {
    from: `${process.env.EMAIL_FROM} <${process.env.SMTP_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.html,
  };

  await transporter.sendMail(message);
};

module.exports = sendEmail;
