// Import nodemailer
const nodemailer = require("nodemailer");

// Create transporter using Mailtrap SMTP
const transporter = nodemailer.createTransport({
  host: "sandbox.smtp.mailtrap.io",  // Mailtrap SMTP host
  port: 2525,                        // Mailtrap SMTP port
  auth: {
    user: "e2dae6a1584254",      // Paste your User from SMTP settings
    pass: "6b2de3bffdeddd"       // Paste your Pass from SMTP settings
  }
});

// Define the email
const mailOptions = {
  from: "test@example.com",           // Can be any fake email
  to: "student@example.com",          // Can be any fake email
  subject: "Mailtrap Test Email",
  text: "Hello! This is a test email from Node.js using Mailtrap."
};

// Send the email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Error sending email:", err);
  } else {
    console.log("Email sent successfully!");
  }
});
