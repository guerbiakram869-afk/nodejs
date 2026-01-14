const nodemailer = require('nodemailer');

// Configure your email settings
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',    // Replace with your email
    pass: 'your-app-password'         // Replace with your app password
  }
});

const mailOptions = {
  from: 'your-email@gmail.com',       // Replace with your email
  to: 'your-email@gmail.com',         // Replace with recipient email
  subject: 'Test Email from Node.js',
  html: '<h1>Hello from Node.js!</h1><p>This is a test email.</p>'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log('Error sending email:', error);
  } else {
    console.log('Email sent:', info.response);
  }
});
